import { setTimeout as promisesSetTimeout } from 'timers/promises';

import WebSocket, { CloseEvent, ErrorEvent, MessageEvent } from 'ws';

import LavaShark from './LavaShark';
import Player from './Player';
import { RESTController } from './rest/RESTController';
import { API_VERSION } from './rest/RESTPaths';
import { generateRandomKey } from './utils/generateRandomKey';
import { VERSION } from '../index';

import type {
    Info,
    NodeOptions,
    NodeStats,
    PlayerEventPayload,
    ReadyPayload,
    RoutePlannerStatus,
    TrackEndEvent,
    TrackExceptionEvent,
    TrackStuckEvent,
    version,
    WebSocketClosedEvent
} from '../@types';


/** How long a node may take to answer a ping, in milliseconds */
const PING_TIMEOUT = 1500;
/**
 * How often the WebSocket is pinged to notice a connection that died, in milliseconds.
 * It takes up to twice as long, which has to stay well below the resume timeout of 60 seconds.
 */
const HEARTBEAT_INTERVAL = 15 * 1000;

export enum NodeState {
    CONNECTING,
    CONNECTED,
    DISCONNECTED
}

export default class Node {
    /** The Lavalink version, set by `getVersion()` */
    public version?: version;
    /** The options the node was created with, with their defaults filled in */
    public readonly options: NodeOptions;

    /** The REST API of the node */
    public rest: RESTController;
    /** The connection attempts made since the node was last connected */
    public retryAttempts: number;

    /** The state of the WebSocket connection */
    public state: NodeState;
    /** The latest statistics the node sent */
    public stats: NodeStats;

    private penalties?: number;
    private ws: WebSocket | null;

    private packetQueue: string[];
    private heartbeatTimer?: NodeJS.Timeout;
    /** Whether the node answered the last heartbeat */
    private isAlive: boolean;
    private retryTimer?: NodeJS.Timeout;
    /** Set by `disconnect()`, so that the socket closing is not taken for a failure */
    private isDisconnecting: boolean;

    private readonly lavashark: LavaShark;

    static checkOptions(options: NodeOptions) {
        if (typeof options !== 'object') {
            throw new TypeError('NodeOptions must be an object');
        }

        if (!options.hostname) {
            throw new TypeError('NodeOptions.hostname is required');
        }
        if (!options.port) {
            throw new TypeError('NodeOptions.port is required');
        }

        if (typeof options.hostname !== 'string') {
            throw new TypeError('NodeOptions.hostname must be a string');
        }
        if (typeof options.port !== 'number') {
            throw new TypeError('NodeOptions.port must be a number');
        }

        if (options.id && typeof options.id !== 'string') {
            throw new TypeError('NodeOptions.id must be a string');
        }
        if (options.password && typeof options.password !== 'string') {
            throw new TypeError('NodeOptions.password must be a string');
        }
        if (options.resuming && typeof options.resuming !== 'boolean') {
            throw new TypeError('NodeOptions.resuming must be a boolean');
        }
        // Lavalink 4.3.0 refuses anything else when the session is made resumable
        if (options.resumeTimeout !== undefined && (!Number.isInteger(options.resumeTimeout) || options.resumeTimeout <= 0)) {
            throw new TypeError('NodeOptions.resumeTimeout must be a positive integer');
        }
        if (options.secure && typeof options.secure !== 'boolean') {
            throw new TypeError('NodeOptions.secure must be a boolean');
        }
        if (options.followRedirects && typeof options.followRedirects !== 'boolean') {
            throw new TypeError('NodeOptions.followRedirects must be a boolean');
        }
        if (options.maxRetryAttempts && typeof options.maxRetryAttempts !== 'number') {
            throw new TypeError('NodeOptions.maxRetryAttempts must be a number');
        }
        if (options.retryAttemptsInterval && typeof options.retryAttemptsInterval !== 'number') {
            throw new TypeError('NodeOptions.retryAttemptsInterval must be a number');
        }
    }

    /**
     * Create a new Node instance
     * @param {LavaShark} lavashark - The LavaShark instance
     * @param {object} options - The node options
     * @param {string} [options.id] - The lavalink node identifier
     * @param {string} options.hostname - The lavalink node hostname
     * @param {number} options.port - The lavalink node port
     * @param {string} [options.password] - The lavalink node password
     * @param {boolean} [options.secure] - Whether the lavalink node uses TLS/SSL or not
     * @param {boolean} [options.resuming=true] - Whether to resume the session after the client disconnects
     * @param {number} [options.resumeTimeout] - The resume timeout, in seconds
     * @param {number} [options.maxRetryAttempts] - The max number of reconnect attempts
     * @param {number} [options.retryAttemptsInterval] - The interval between reconnect attempts, in milliseconds
     * @param {boolean} [options.followRedirects=true] - Whether to follow redirects (3xx status codes)
     */
    constructor(lavashark: LavaShark, options: NodeOptions) {
        Node.checkOptions(options);

        this.lavashark = lavashark;

        options.resuming ??= true;
        options.followRedirects ??= true;
        this.options = options;

        this.retryAttempts = 0;
        this.state = NodeState.DISCONNECTED;

        this.stats = {
            playingPlayers: 0,
            players: 0,
            uptime: 0,
            memory: {
                reservable: 0,
                used: 0,
                free: 0,
                allocated: 0,
            },
            cpu: {
                cores: 0,
                systemLoad: 0,
                lavalinkLoad: 0,
            },
            frameStats: {
                sent: 0,
                nulled: 0,
                deficit: 0,
            }
        };

        this.packetQueue = [];
        this.isAlive = false;
        this.isDisconnecting = false;

        this.rest = new RESTController(this);
        this.ws = null;
    }

    /** The `id` of the node, or its hostname when it has none */
    get identifier() {
        return this.options.id ?? this.options.hostname;
    }

    /** How loaded the node is, the lower the better; `Infinity` while it is not connected */
    get totalPenalties() {
        if (this.state !== NodeState.CONNECTED || !this.ws) {
            return Infinity;
        }
        else {
            return this.penalties ?? 0;
        }
    }

    private calcPenalties() {
        const totalWeight = 100; // Total weight is 100%

        // Weights for each penalty category
        const weightCpuPenalty = 25;
        const weightDeficitFramePenalty = 30;
        const weightNullFramePenalty = 15;
        const weightPlayingPlayers = 30;

        const cpuPenalty = Math.pow(1.05, 100 * this.stats.cpu.systemLoad) * 10 - 10;
        let deficitFramePenalty = 0, nullFramePenalty = 0;

        if (this.stats.frameStats) {
            deficitFramePenalty = Math.pow(1.03, this.stats.frameStats.deficit * 2);
            nullFramePenalty = Math.pow(1.03, this.stats.frameStats.nulled);
        }

        // Calculate weighted values for each penalty category
        const weightedPlayingPlayers = (weightPlayingPlayers / totalWeight) * this.stats.playingPlayers;
        const weightedDeficitFramePenalty = (weightDeficitFramePenalty / totalWeight) * deficitFramePenalty;
        const weightedNullFramePenalty = (weightNullFramePenalty / totalWeight) * nullFramePenalty;
        const weightedCpuPenalty = (weightCpuPenalty / totalWeight) * cpuPenalty;

        // Not cut to 32 bits: the penalty of lost frames gets large enough to wrap around to a small one
        this.penalties = Math.round((weightedPlayingPlayers + weightedDeficitFramePenalty + weightedNullFramePenalty + weightedCpuPenalty) * 100);
    }

    /**
     * Connect to node 
     */
    public connect() {
        if (this.state !== NodeState.DISCONNECTED) return;

        clearTimeout(this.retryTimer);
        this.isDisconnecting = false;
        ++this.retryAttempts;

        this.state = NodeState.CONNECTING;

        const headers: Record<string, string> = {
            'User-Id': this.lavashark.clientId,
            'Client-Name': `LavaShark/${VERSION}_${generateRandomKey(8)}`,
            Authorization: this.options.password ?? 'youshallnotpass'
        };

        // Lavalink goes on playing for a while after a disconnect, under the same session
        if (this.options.resuming && this.rest.sessionId) {
            headers['Session-Id'] = this.rest.sessionId;
        }

        const wsUrl = `ws${this.options.secure ? 's' : ''}://${this.options.hostname}:${this.options.port}/v${API_VERSION}/websocket`;

        this.ws = new WebSocket(wsUrl, {
            headers,
            followRedirects: this.options.followRedirects
        });

        this.ws.onopen = this.open.bind(this);
        this.ws.onmessage = this.message.bind(this);
        this.ws.onerror = this.error.bind(this);
        this.ws.onclose = this.close.bind(this);
        this.ws.on('pong', this.pong.bind(this));
    }

    /**
     * Disconnect from node, without reconnecting on its own
     * @param {boolean} full - Fully disconnect the node. Removes it from the nodes list and stops the periodic reconnection
     */
    public disconnect(full: boolean = false) {
        this.isDisconnecting = true;
        clearTimeout(this.retryTimer);

        if (full && this.lavashark) this.lavashark.stopCheckNodeState(this.identifier);
        if (this.ws !== null) this.ws.close(1000, 'LavaShark: disconnect');
    }

    /**
     * Reconnects the node
     * @returns {Promise<boolean>} Whether the node is connected afterwards
     */
    public async reconnect(): Promise<boolean> {
        this.disconnect();
        await promisesSetTimeout(50);
        this.connect();
        await promisesSetTimeout(2000);

        return (this.state as NodeState) === NodeState.CONNECTED;
    }

    /**
     * Tells Lavalink to keep the session, and its players, for `resumeTimeout` seconds after a disconnect
     * @returns {Promise<boolean>} Whether Lavalink accepted it
     */
    public async updateNodeSession(): Promise<boolean> {
        try {
            await this.rest.updateSession(true, this.options.resumeTimeout ?? 60);
            return true;
        } catch (_) {
            this.lavashark.emit('error', this, new Error(`Updating session failed, on node "${this.identifier}"`));
            return false;
        }
    }

    private startHeartbeat() {
        this.isAlive = true;
        this.heartbeatTimer = setInterval(() => {
            // A connection that died without being closed never answers, and would stay "connected"
            if (!this.isAlive) {
                this.lavashark.emit('warn', this, `Node "${this.identifier}" did not answer the heartbeat`);
                this.ws?.terminate();
                return;
            }

            this.isAlive = false;
            this.ws?.ping();
        }, HEARTBEAT_INTERVAL);
    }

    private stopHeartbeat() {
        clearInterval(this.heartbeatTimer);
    }

    /**
     * Get the Lavalink Node version
     * @returns {Promise<version>}
     */
    public async getVersion(): Promise<version> {
        const version = (await this.rest.version()).toString();
        this.version = version;
        return version;
    }

    /**
     * Get the Lavalink Node information
     * @returns {Promise<Info>}
     */
    public async getInfo(): Promise<Info> {
        return this.rest.info();
    }

    /**
     * Get the Lavalink Node stats
     * @param {number} [timeout] - Timeout value in milliseconds
     * @returns {Promise<NodeStats>}
     */
    public async getStats(timeout?: number): Promise<NodeStats> {
        const stats = await this.rest.stats(timeout);
        this.stats = stats;
        return stats;
    }

    /**
     * Get the ping for the node. A node that does not answer in time stays connected,
     * it is the heartbeat of the WebSocket that drops a dead connection.
     * @param {number} timeout - Timeout value in milliseconds
     * @returns {Promise<number>} - Node latency in milliseconds, or -1 if it did not answer
     */
    public async getPing(timeout: number = PING_TIMEOUT): Promise<number> {
        const startTime = Date.now();

        try {
            await this.getStats(timeout);
        } catch (error) {
            this.lavashark.emit('warn', this, `Failed to ping node "${this.identifier}": ${error instanceof Error ? error.message : String(error)}`);
            return -1;
        }

        return Date.now() - startTime;
    }

    /**
     * Gets the route planner status
     * @returns {Promise<Object>}
     */
    public getRoutePlannerStatus(): Promise<RoutePlannerStatus> {
        return this.rest.getRoutePlannerStatus();
    }

    /**
     * Unmarks a failed address
     * @param {string} address - The address to unmark
     */
    public unmarkFailedAddress(address: string) {
        return this.rest.freeRoutePlannerAddress(address);
    }

    /**
     * Unmarks all failed address
     */
    public unmarkAllFailedAddress() {
        return this.rest.freeAllRoutePlannerAddresses();
    }

    /**
     * Update node stats
     * @param {number} timeout - Timeout value in milliseconds
     */
    public async updateStats(timeout: number = PING_TIMEOUT): Promise<void> {
        if (await this.getPing(timeout) >= 0) this.calcPenalties();
    }

    private handlePlayerEvent(e: PlayerEventPayload) {
        const player = this.lavashark.players.get(e.guildId);

        if (!player || player.node !== this) return;

        switch (e.type) {
            case 'TrackStartEvent': {
                this.handleTrackStart(player);
                break;
            }
            case 'TrackEndEvent': {
                player.handleTrackEnd((e as TrackEndEvent).reason);
                break;
            }
            case 'TrackStuckEvent': {
                this.handleTrackStuck(e as TrackStuckEvent, player);
                break;
            }
            case 'TrackExceptionEvent': {
                player.handleTrackException(e as TrackExceptionEvent);
                break;
            }
            case 'WebSocketClosedEvent': {
                this.handleWSClose(e as WebSocketClosedEvent, player);
                break;
            }
            default: {
                this.lavashark.emit('warn', this, `Unhandled player event. Unknown event type: ${e.type}`);
                break;
            }
        }
    }

    private handleTrackStart(player: Player) {
        player.playing = true;

        if (player.moving) {
            player.moving = false;
            return;
        }

        if (player.current) {
            this.lavashark.emit('trackStart', player, player.current);
        }
    }

    private handleTrackStuck(ev: TrackStuckEvent, player: Player) {
        if (player.current) {
            this.lavashark.emit('trackStuck', player, player.current, ev.thresholdMs);
        }
    }

    private handleWSClose(ev: WebSocketClosedEvent, player: Player) {
        this.lavashark.emit('playerDisconnect', player, ev.code, ev.reason);

        switch (ev.code) {
            case 1001:
            case 1006:
            case 4015:
                player.refreshVoice();
                break;
            case 4006:
            case 4009:
                // Not for a player that has left its channel: it is not to be brought back
                if (player.voiceState.sessionId) {
                    player.rejoin().catch((error) => this.lavashark.emit('error', this, error));
                }
                break;
        }
    }

    // ---------- WebSocket event handlers ----------

    private open() {
        this.state = NodeState.CONNECTED;
        this.lavashark.emit('nodeConnect', this);

        this.retryAttempts = 0;
        this.startHeartbeat();

        for (let i = 0; i < this.packetQueue.length; i++) {
            if (this.state !== NodeState.CONNECTED) break;
            const packet = this.packetQueue.shift();

            if (packet) this.ws?.send(packet);
        }
    }

    private message({ data }: MessageEvent) {
        const payload = JSON.parse(data as string);

        switch (payload.op) {
            case 'ready': {
                void this.ready(payload as ReadyPayload);
                break;
            }
            case 'stats': {
                delete payload.op;
                this.stats = payload as NodeStats;
                this.calcPenalties();
                this.lavashark.emit('debug', `Node "${this.identifier}" penalties: ${this.totalPenalties}`);
                break;
            }
            case 'playerUpdate': {
                const player = this.lavashark.players.get(payload.guildId);
                // The node a player has left can still report on it
                if (player?.node === this) player.update(payload.state);
                break;
            }
            case 'event': {
                this.handlePlayerEvent(payload);
                break;
            }
            default: {
                this.lavashark.emit('warn', this, 'Unknown payload op: ' + payload.op);
                break;
            }
        }

        this.lavashark.emit('raw', this, payload);
    }

    /**
     * Takes over the session of the node. A session that is not the resumed previous one
     * has none of the players, so their voice connection and playback are given to it again.
     */
    private async ready({ resumed, sessionId }: ReadyPayload): Promise<void> {
        const hadSession = this.rest.sessionId !== null;
        this.rest.sessionId = sessionId;

        if (this.options.resuming) {
            await this.updateNodeSession();
        }

        if (resumed) {
            this.lavashark.emit('nodeResume', this);
            return;
        }

        if (!hadSession) return;

        for (const player of this.lavashark.players.values()) {
            if (player.node !== this) continue;

            try {
                await player.restore();
            } catch (error) {
                this.lavashark.emit('error', this, new Error(`Failed to restore player ${player.guildId}: ${error instanceof Error ? error.message : String(error)}`));
            }
        }
    }

    private error({ error, message }: ErrorEvent) {
        // Closing a socket that is still connecting raises an error
        if (this.isDisconnecting || message.includes('connect ECONNREFUSED')) return;
        if (message.includes('Unexpected server response: 401')) {
            this.retryAttempts = Infinity;
            this.lavashark.emit('error', this, new Error('Authentication failed!'));
            return;
        }
        this.lavashark.emit('error', this, error);
    }

    private async close({ code, reason, wasClean }: CloseEvent) {
        this.state = NodeState.DISCONNECTED;

        this.stopHeartbeat();

        this.ws?.removeAllListeners();
        this.ws = null;

        for (const player of this.lavashark.players.values()) {
            if (player.node === this) player.holdPosition();
        }

        if (wasClean || this.isDisconnecting) {
            this.lavashark.emit('nodeDisconnect', this, code, reason);
            return;
        }

        try {
            const newNode = await this.lavashark.bestNode();

            if (newNode) {
                for (const player of this.lavashark.players.values()) {
                    if (player.node !== this) continue;

                    try {
                        await player.moveNode(newNode);
                    } catch (error) {
                        this.lavashark.emit('error', this, new Error(`Failed to move player ${player.guildId}: ${error instanceof Error ? error.message : String(error)}`));
                    }
                }
            }
        } catch (_) {
            // no available nodes, so we can't move the players
        }

        this.lavashark.emit('error', this, new Error(`WebSocket closed abnormally with code ${code}.`));

        // `disconnect()` may have been called while the players were moved
        if (this.isDisconnecting || this.retryAttempts > (this.options.maxRetryAttempts ?? 10)) return;

        if (this.retryAttempts === 0) this.connect();
        else this.retryTimer = setTimeout(() => this.connect(), this.options.retryAttemptsInterval ?? 5000);
    }

    private pong(data: Buffer) {
        this.isAlive = true;
        this.lavashark.emit('pong', this, data);
    }

    // ----------------------------------------------
}
