import { EventEmitter } from 'events';

import Node, { NodeState } from './Node';
import Player from './Player';
import Track from './queue/Track';

import { AbstractExternalSource } from './sources/AbstractExternalSource';
import AppleMusic from './sources/AppleMusic';
import Deezer from './sources/Deezer';
import Spotify from './sources/Spotify';

import type {
    IncomingDiscordPayload,
    LavaSharkEvents,
    LavaSharkOptions,
    OutgoingDiscordPayload,
    PlayerOptions,
    SEARCH_SOURCE,
    SearchResult,
    VoiceServerUpdatePayload,
    VoiceStateUpdatePayload
} from '../@types';


/** How long `bestNode()` keeps its choice, in milliseconds */
const BEST_NODE_LIFETIME = 30 * 1000;
/** How often disconnected nodes are connected again, in milliseconds */
const NODE_CHECK_INTERVAL = 5 * 60 * 1000;
/** The Lavalink search prefix of each search source */
const SEARCH_PREFIXES: Record<SEARCH_SOURCE, string> = {
    youtube: 'ytsearch:',
    youtubemusic: 'ytmsearch:',
    soundcloud: 'scsearch:'
};

/**
 * What a query starts with when it is not words to search for: a URL, or a lookup of a source that the
 * node or one of its plugins (LavaSrc, for one) provides. Listed one by one, so `research: …` stays words.
 */
const NODE_IDENTIFIER = /^(?:https?:\/\/|ftts:\/\/|(?:yt|ytm|sc|sp|am|dz|ym|vk|td|qb|js)(?:search|isrc|rec):)/;

export default class LavaShark extends EventEmitter {
    public clientId: string;
    public nodes: Node[];
    public players: Map<string, Player>;    // <guildId, Player> 

    private externalSources: AbstractExternalSource[];
    private checkNodesStateTimer?: NodeJS.Timeout;
    /** The node `bestNode()` chose last, which it keeps for a while */
    private chosenNode: { node: Node; expiresAt: number } | null;

    private readonly defaultSearchSource: SEARCH_SOURCE;
    public readonly unresolvedSearchSource: SEARCH_SOURCE;
    public readonly useISRC: boolean;

    /**
     * @param {String} guildId - guildId
     * @param {OutgoingDiscordPayload} payload - payload
     * 
     * @example
     * ```ts
     * sendWS: (guildId, payload) => {
     *     client.guilds.cache.get(guildId)?.shard.send(payload); 
     * }
     * ```
     */
    public readonly sendWS: (guildId: string, payload: OutgoingDiscordPayload) => void;

    static checkOptions(options: LavaSharkOptions) {
        if (typeof options !== 'object') {
            throw new TypeError('LavaSharkOptions must be an object');
        }

        if (!options.nodes) {
            throw new TypeError('LavaSharkOptions must contain a nodes property');
        }

        if (!Array.isArray(options.nodes)) {
            throw new TypeError('LavaSharkOptions.nodes must be an array');
        }

        if (options.nodes.length === 0) {
            throw new TypeError('LavaSharkOptions.nodes must contain at least one node');
        }

        // Nodes are told apart, reconnected and removed by this
        const identifiers = options.nodes.map(node => node.id ?? node.hostname);

        if (new Set(identifiers).size !== identifiers.length) {
            throw new TypeError('LavaSharkOptions.nodes must have unique identifiers: set `id` for nodes that share a hostname');
        }

        if (!options.sendWS || typeof options.sendWS !== 'function') {
            throw new TypeError('LavaSharkOptions.sendWS must be a function');
        }

        if (options.disabledSources && typeof options.disabledSources !== 'object' && !Array.isArray(options.disabledSources)) {
            throw new TypeError('LavaSharkOptions.disabledSources must be an array');
        }

        if (options.useISRC && typeof options.useISRC !== 'boolean') {
            throw new TypeError('LavaSharkOptions.useISRC must be a boolean');
        }
    }

    /**
     * Create a new LavaShark instance
     * @param {object} options - The LavaShark options
     * @param {object[]} options.nodes - The lavalink nodes array
     * @param {string} [options.nodes[].id] - The lavalink node identifier
     * @param {string} [options.nodes[].hostname] - The lavalink node hostname
     * @param {number} [options.nodes[].port] - The lavalink node port
     * @param {string} [options.nodes[].password] - The lavalink node password
     * @param {boolean} [options.nodes[].secure] - Whether the lavalink node uses TLS/SSL or not
     * @param {boolean} [options.nodes[].followRedirects=true] - Whether to follow redirects or not
     * @param {boolean} [options.nodes[].resuming=true] - Whether to resume the session after a disconnect
     * @param {number} [options.nodes[].resumeTimeout] - The resume timeout, in seconds
     * @param {number} [options.nodes[].maxRetryAttempts] - The max number of retry attempts
     * @param {number} [options.nodes[].retryAttemptsInterval] - The interval between retry attempts
     * @param {string} [options.defaultSearchSource] - The default search source
     * @param {string} [options.unresolvedSearchSource] - The unresolved search source
     * 
     * @param {object} [options.spotify] - The spotify credential options
     * @param {string} [options.spotify.clientId] - The spotify client id
     * @param {string} [options.spotify.clientSecret] - The spotify client secret
     * @param {string} [options.spotify.market] - The spotify market
     * 
     * @param {string[]} [options.disabledSources] - Disables, apple music, deezer or spotify
     * @param {boolean} [options.useISRC] - Whether to use ISRC to resolve tracks or not
     * @param {Function} options.sendWS - The function to send websocket messages to the main gateway
     */
    constructor(options: LavaSharkOptions) {
        super();

        LavaShark.checkOptions(options);

        this.nodes = [];
        this.defaultSearchSource = options.defaultSearchSource ?? 'youtube';
        this.unresolvedSearchSource = options.unresolvedSearchSource ?? 'youtube';
        this.useISRC = options.useISRC ?? true;

        this.externalSources = [];
        const disabledSources = options.disabledSources ?? [];

        if (!disabledSources.includes('SPOTIFY')) this.externalSources.push(new Spotify(this, options.spotify?.clientId, options.spotify?.clientSecret, options.spotify?.market));
        if (!disabledSources.includes('APPLE_MUSIC')) this.externalSources.push(new AppleMusic(this));
        if (!disabledSources.includes('DEEZER')) this.externalSources.push(new Deezer(this));

        this.sendWS = options.sendWS;

        this.players = new Map();

        for (const node of options.nodes) {
            const newNode = new Node(this, node);
            this.nodes.push(newNode);
        }

        this.chosenNode = null;
    }

    public emit<EventName extends keyof LavaSharkEvents>(event: EventName, ...args: Parameters<LavaSharkEvents[EventName]>): boolean {
        return super.emit(event, ...args);
    }

    public on<EventName extends keyof LavaSharkEvents>(event: EventName, listener: LavaSharkEvents[EventName]): this {
        return super.on(event, listener);
    }

    public once<EventName extends keyof LavaSharkEvents>(event: EventName, listener: LavaSharkEvents[EventName]): this {
        return super.once(event, listener);
    }


    /**
     * Get the best available node: the least loaded connected one that answers.
     * The choice is kept for 30 seconds while that node stays connected.
     * @returns {Promise<Node>}
     * @throws {Error} If no node is connected
     */
    public async bestNode(): Promise<Node> {
        const chosen = this.chosenNode;

        if (chosen && Date.now() < chosen.expiresAt && chosen.node.state === NodeState.CONNECTED && this.nodes.includes(chosen.node)) {
            return chosen.node;
        }

        // `nodes` keeps its order, callers match it against the results of `nodesPing()`
        const candidates = this.nodes
            .filter(node => node.state === NodeState.CONNECTED)
            .sort((a, b) => a.totalPenalties - b.totalPenalties);

        if (candidates.length === 0) {
            throw new Error('No connected nodes!');
        }

        let best = candidates[0];

        // With a single node there is nothing to choose between
        if (candidates.length > 1) {
            for (const node of candidates) {
                if (await node.getPing() >= 0) {
                    best = node;
                    break;
                }
            }
        }

        this.chosenNode = { node: best, expiresAt: Date.now() + BEST_NODE_LIFETIME };

        return best;
    }

    /**
     * Adds an external source that produces a SearchResult with UnresolvedTracks
     * @param {AbstractExternalSource} extSource - The external source
     */
    public addExternalSource(extSource: AbstractExternalSource) {
        if (!(extSource instanceof AbstractExternalSource)) {
            throw new TypeError('External source must extend AbstractExternalSource');
        }

        this.externalSources.push(extSource);
    }

    /**
     * Decodes a track by its base64 string
     * @param {string} encoded - The base64 encoded track
     * @returns {Promise<Track>}
     */
    public async decodeTrack(encoded: string): Promise<Track> {
        const node = await this.bestNode();

        return new Track(await node.rest.decodeTrack(encoded));
    }

    /**
     * Decodes multiple tracks by their base64 string
     * @param {string[]} encodedTracks - The base64 encoded tracks
     * @returns {Promise<Track[]>}
     */
    public async decodeTracks(encodedTracks: string[]): Promise<Track[]> {
        const node = await this.bestNode();
        const res = await node.rest.decodeTracks(encodedTracks);

        return res.map(it => new Track(it));
    }

    /**
     * Regularly check the connection state of all nodes
     */
    private keepCheckNodesState() {
        this.checkNodesStateTimer = setInterval(() => {
            const reconnectPromises = this.nodes.map(async node => {
                if (node.state !== NodeState.DISCONNECTED) return;

                this.emit('warn', node, `Try to reconnect to the disconnected node "${node.identifier}"`);

                if (await node.reconnect().catch(() => false)) {
                    this.emit('debug', `Successfully reconnected the disconnected node "${node.identifier}"`);
                } else {
                    this.emit('warn', node, `Failed to reconnect the disconnected node "${node.identifier}"`);
                }
            });

            Promise.allSettled(reconnectPromises).then(() => {
                this.emit('debug', 'Checked the connection status of all nodes');
            });
        }, NODE_CHECK_INTERVAL);
    }

    /**
     * Stop the reconnection check of the node
     * @param {string} nodeIdentifier - The identifier of the node
     */
    public stopCheckNodeState(nodeIdentifier: string) {
        this.nodes = this.nodes.filter(node => node.identifier !== nodeIdentifier);

        if (this.nodes.length === 0 && this.checkNodesStateTimer) {
            clearInterval(this.checkNodesStateTimer);
            this.checkNodesStateTimer = undefined;
            this.emit('debug', 'Stopped checking node states because there are no connected nodes left');
        }
    }

    /**
     * Creates a new player or returns an existing one
     * @param {object} options - The player options
     * @param {string} options.guildId - The guild id that player belongs to
     * @param {string} options.voiceChannelId - The voice channel id
     * @param {string} [options.textChannelId] - The text channel id
     * @param {boolean} [options.selfDeaf=false] - Whether the bot joins the voice channel deafened or not
     * @param {boolean} [options.selfMute=false] - Whether the bot joins the voice channel muted or not
     * @param {Queue} [options.queue] - The queue for this player
     * @returns {Player}
     */
    public createPlayer(options: PlayerOptions): Player {
        let player = this.players.get(options.guildId);

        if (player) {
            return player;
        }

        player = new Player(this, options);
        this.players.set(options.guildId, player);

        return player;
    }

    /**
     * Retrieve an existing player using the guild id
     * @param {string} guildId - The guild id that player belongs to
     * @returns {Player}
     */
    public getPlayer(guildId: string): Player | null {
        if (typeof guildId !== 'string') {
            throw new TypeError('guildId must be a non-empty string');
        }

        return this.players.get(guildId) ?? null;
    }

    /**
     * Search by song name or use music URL
     * @param {string} query - Words to search for, a URL, or an identifier with a search prefix such as `spsearch:`
     * @param {('youtube' | 'youtubemusic' | 'soundcloud')} [source=youtube] - Where words are searched
     * @returns {Promise<SearchResult>}
     */
    public async search(query: string, source: SEARCH_SOURCE = this.defaultSearchSource): Promise<SearchResult> {
        if (typeof query !== 'string') {
            throw new TypeError('Search query must be a non-empty string');
        }

        for (const externalSource of this.externalSources) {
            try {
                const loadRes = await externalSource.loadItem(query);

                if (loadRes) return loadRes;
            } catch (error) {
                // A failed lookup is a result, the same as when Lavalink cannot load something
                return {
                    loadType: 'error',
                    tracks: [],
                    exception: { message: String(error), severity: 'suspicious', cause: '' }
                };
            }
        }

        if (!NODE_IDENTIFIER.test(query)) {
            query = `${SEARCH_PREFIXES[source] ?? SEARCH_PREFIXES.youtube}${query}`;
        }

        const node = await this.bestNode();
        const res = await node.rest.loadTracks(query);

        switch (res.loadType) {
            case 'track': {
                return { loadType: res.loadType, tracks: [new Track(res.data)] };
            }
            case 'search': {
                return { loadType: res.loadType, tracks: res.data.map(t => new Track(t)) };
            }
            case 'playlist': {
                const tracks = res.data.tracks.map(t => new Track(t));

                return {
                    loadType: res.loadType,
                    tracks,
                    playlistInfo: {
                        name: res.data.info.name,
                        duration: tracks.reduce((acc, cur) => acc + cur.duration.value, 0),
                        selectedTrack: res.data.info.selectedTrack
                    }
                };
            }
            case 'error': {
                return { loadType: res.loadType, tracks: [], exception: res.data };
            }
            default: {
                return { loadType: 'empty', tracks: [] };
            }
        }
    }

    /**
     * Connects to all lavalink nodes
     * @param {string} clientId - The client id (BOT)
     */
    public start(clientId: string) {
        if (typeof clientId !== 'string') {
            throw new TypeError('clientId must be a string');
        }

        this.clientId = clientId;

        for (const node of this.nodes) {
            node.connect();
        }

        if (this.checkNodesStateTimer) clearInterval(this.checkNodesStateTimer);
        this.keepCheckNodesState();
    }

    /**
     * Ends everything this client runs: destroys the players, gives up the sessions of the nodes,
     * disconnects them and stops the periodic check. Call it while the Discord gateway is still open,
     * so that the players can leave their voice channels. `start()` connects again.
     * @returns {Promise<void>} Never rejects, what fails is reported with `error`
     */
    public async shutdown(): Promise<void> {
        clearInterval(this.checkNodesStateTimer);
        this.checkNodesStateTimer = undefined;

        await Promise.all(Array.from(this.players.values(), player => player.destroy()));

        await Promise.all(this.nodes.map(async (node) => {
            // Lavalink would otherwise keep the session for `resumeTimeout`
            if (node.state === NodeState.CONNECTED && node.options.resuming) {
                await node.rest.updateSession(false).catch((error) => {
                    this.reportFailure(node, `Failed to end the session on node "${node.identifier}"`, error);
                });
            }

            node.disconnect();
            node.rest.sessionId = null;
        }));
    }

    /**
     * Reports a failure of a call that promises never to reject
     * @inner
     */
    public reportFailure(node: Node, message: string, error: unknown): void {
        const failure = new Error(`${message}: ${error instanceof Error ? error.message : String(error)}`);

        // `emit` throws an `error` that nothing listens for
        if (this.listenerCount('error') > 0) this.emit('error', node, failure);
        else this.emit('debug', failure.message);
    }

    /**
     * Handles voice state & voice server update packets
     * @param payload - The voice packet
     */
    public handleVoiceUpdate(payload: IncomingDiscordPayload) {
        if (payload.op !== 0) return;

        const { guild_id: guildId } = payload.d as { guild_id?: string };

        if (!guildId) return;

        const player = this.players.get(guildId);

        if (!player) return;

        if (payload.t === 'VOICE_STATE_UPDATE') {
            const packet = payload as VoiceStateUpdatePayload;

            if (packet.d.user_id !== this.clientId) return;

            if (!packet.d.channel_id) {
                player.handleVoiceLeave();
                return;
            }

            player.voiceChannelId = packet.d.channel_id;

            if (player.voiceState.sessionId === packet.d.session_id) return;
            player.voiceState.sessionId = packet.d.session_id;

            this.emit('debug', `Received voiceStateUpdate from discord gateway for player ${player.guildId}. Voice channel id: ${player.voiceChannelId}. SessionID: ${player.voiceState.sessionId}`);

            if (player.voiceState.event) {
                player.refreshVoice();
            }
        }
        else if (payload.t === 'VOICE_SERVER_UPDATE') {
            const packet = payload as VoiceServerUpdatePayload;

            // Sometimes discord sends a partial voice server update packet, with null endpoint
            // Just wait for a new one I guess ?
            if (!packet.d.endpoint) {
                return;
            }

            player.voiceState.event = {
                ...packet.d
            };

            this.emit('debug', `Received voiceServerUpdate from discord gateway for player ${player.guildId}. Endpoint: ${player.voiceState.event.endpoint}`);

            if (player.voiceState.sessionId) {
                player.refreshVoice();
            }
        }
    }

    /**
     * Get the ping for a single node
     * @param {Node} node - The node to ping
     * @param {number} [timeout] - Timeout value in milliseconds
     * @returns {Promise<number>} - Node latency, in milliseconds
     */
    public async nodePing(node: Node, timeout?: number): Promise<number> {
        if (!node || !(node instanceof Node)) {
            throw new Error('Invalid node parameter. Expected Node instance.');
        }

        return node.getPing(timeout);
    }

    /**
     * Get the ping for all nodes
     * @param {number} [timeout] - Timeout value in milliseconds
     * @returns {Promise<Number[]>} - All node latency, in milliseconds
     */
    public async nodesPing(timeout?: number): Promise<number[]> {
        if (this.nodes.length === 0) {
            throw new Error('No nodes available for pinging.');
        }

        return Promise.all(this.nodes.map(node => node.getPing(timeout)));
    }
}
