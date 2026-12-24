import LavaShark from './LavaShark';
import { RESTController } from './rest/RESTController';
import type { Info, NodeOptions, NodeStats, RoutePlannerStatus, version } from '../@types';
export declare enum NodeState {
    CONNECTING = 0,
    CONNECTED = 1,
    DISCONNECTED = 2
}
export default class Node {
    /** The Lavalink version, set by `getVersion()` */
    version?: version;
    /** The options the node was created with, with their defaults filled in */
    readonly options: NodeOptions;
    /** The REST API of the node */
    rest: RESTController;
    /** The connection attempts made since the node was last connected */
    retryAttempts: number;
    /** The state of the WebSocket connection */
    state: NodeState;
    /** The latest statistics the node sent */
    stats: NodeStats;
    private penalties?;
    private ws;
    private packetQueue;
    private heartbeatTimer?;
    /** Whether the node answered the last heartbeat */
    private isAlive;
    private retryTimer?;
    /** Set by `disconnect()`, so that the socket closing is not taken for a failure */
    private isDisconnecting;
    private readonly lavashark;
    static checkOptions(options: NodeOptions): void;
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
    constructor(lavashark: LavaShark, options: NodeOptions);
    /** The `id` of the node, or its hostname when it has none */
    get identifier(): string;
    /** How loaded the node is, the lower the better; `Infinity` while it is not connected */
    get totalPenalties(): number;
    private calcPenalties;
    /**
     * Connect to node
     */
    connect(): void;
    /**
     * Disconnect from node, without reconnecting on its own
     * @param {boolean} full - Fully disconnect the node. Removes it from the nodes list and stops the periodic reconnection
     */
    disconnect(full?: boolean): void;
    /**
     * Reconnects the node
     * @returns {Promise<boolean>} Whether the node is connected afterwards
     */
    reconnect(): Promise<boolean>;
    /**
     * Tells Lavalink to keep the session, and its players, for `resumeTimeout` seconds after a disconnect
     * @returns {Promise<boolean>} Whether Lavalink accepted it
     */
    updateNodeSession(): Promise<boolean>;
    private startHeartbeat;
    private stopHeartbeat;
    /**
     * Get the Lavalink Node version
     * @returns {Promise<version>}
     */
    getVersion(): Promise<version>;
    /**
     * Get the Lavalink Node information
     * @returns {Promise<Info>}
     */
    getInfo(): Promise<Info>;
    /**
     * Get the Lavalink Node stats
     * @param {number} [timeout] - Timeout value in milliseconds
     * @returns {Promise<NodeStats>}
     */
    getStats(timeout?: number): Promise<NodeStats>;
    /**
     * Get the ping for the node. A node that does not answer in time stays connected,
     * it is the heartbeat of the WebSocket that drops a dead connection.
     * @param {number} timeout - Timeout value in milliseconds
     * @returns {Promise<number>} - Node latency in milliseconds, or -1 if it did not answer
     */
    getPing(timeout?: number): Promise<number>;
    /**
     * Gets the route planner status
     * @returns {Promise<Object>}
     */
    getRoutePlannerStatus(): Promise<RoutePlannerStatus>;
    /**
     * Unmarks a failed address
     * @param {string} address - The address to unmark
     */
    unmarkFailedAddress(address: string): Promise<void>;
    /**
     * Unmarks all failed address
     */
    unmarkAllFailedAddress(): Promise<void>;
    /**
     * Update node stats
     * @param {number} timeout - Timeout value in milliseconds
     */
    updateStats(timeout?: number): Promise<void>;
    private handlePlayerEvent;
    private handleTrackStart;
    private handleTrackStuck;
    private handleWSClose;
    private open;
    private message;
    /**
     * Takes over the session of the node. A session that is not the resumed previous one
     * has none of the players, so their voice connection and playback are given to it again.
     */
    private ready;
    private error;
    private close;
    private pong;
}
