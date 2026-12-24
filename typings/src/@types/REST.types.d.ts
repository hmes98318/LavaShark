import type { Dispatcher } from "undici";
import type Track from "../lib/queue/Track";
import type UnresolvedTrack from "../lib/queue/UnresolvedTrack";
import type { FilterPayload } from "./Filter.types";
import type { ITrack, PlaylistInfo } from "./Track.types";
export type UpdatePlayerOptions = {
    track?: {
        encoded?: string | null;
        identifier?: string;
    };
    position?: number;
    endTime?: number;
    volume?: number;
    paused?: boolean;
    filters?: FilterPayload;
    voice?: {
        sessionId: string;
        token: string;
        endpoint: string;
        channelId?: string;
    };
    noReplace?: boolean;
};
export type LavalinkRESTError = {
    timestamp: number;
    status: number;
    error: string;
    trace?: string;
    message: string;
    path: string;
};
export type RequestOptions = {
    path: string;
    method: Dispatcher.HttpMethod;
    json?: unknown;
    headers?: Record<string, string>;
    /** How long the node may take to answer, in milliseconds (default: 30s) */
    timeout?: number;
};
export type LoadException = {
    message: string | null;
    severity: 'common' | 'suspicious' | 'fault';
    cause: string;
};
export type PlaylistData = {
    info: PlaylistInfo;
    pluginInfo: object;
    tracks: ITrack[];
};
/** The answer of Lavalink to a track lookup, whose `data` depends on `loadType` */
export type LoadTracksResult = {
    loadType: 'track';
    data: ITrack;
} | {
    loadType: 'playlist';
    data: PlaylistData;
} | {
    loadType: 'search';
    data: ITrack[];
} | {
    loadType: 'empty';
    data: Record<string, never>;
} | {
    loadType: 'error';
    data: LoadException;
};
export type SearchResult = {
    loadType: LoadTracksResult['loadType'];
    /** Empty for `empty` and `error` */
    tracks: Array<Track | UnresolvedTrack>;
    /** Set for `playlist` */
    playlistInfo?: PlaylistInfo;
    /** Set for `error` */
    exception?: LoadException;
};
