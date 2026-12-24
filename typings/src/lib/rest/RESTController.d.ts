import Node from '../Node';
import type { Info, ITrack, LoadTracksResult, NodeStats, RequestOptions, RoutePlannerStatus, UpdatePlayerOptions } from '../../@types';
export declare class RESTController {
    private readonly node;
    /** The session of the node's WebSocket, which player requests belong to */
    sessionId: string | null;
    private readonly restUrl;
    constructor(node: Node);
    /** The session id for a path. Lavalink answers 404 until the node has sent it. */
    private get session();
    decodeTrack(encodedTrack: string): Promise<ITrack>;
    decodeTracks(encodedTracks: string[]): Promise<ITrack[]>;
    getRoutePlannerStatus(): Promise<RoutePlannerStatus>;
    freeRoutePlannerAddress(address: string): Promise<void>;
    freeAllRoutePlannerAddresses(): Promise<void>;
    loadTracks(identifier: string): Promise<LoadTracksResult>;
    updateSession(resuming: boolean, timeout?: number): Promise<void>;
    destroyPlayer(guildId: string): Promise<void>;
    updatePlayer(guildId: string, options: UpdatePlayerOptions): Promise<void>;
    version(): Promise<Buffer>;
    info(): Promise<Info>;
    stats(timeout?: number): Promise<NodeStats>;
    request<T = unknown>(options: RequestOptions): Promise<T>;
    /** A proxy in front of the node may add parameters such as `charset` to the content type. */
    private isJson;
}
