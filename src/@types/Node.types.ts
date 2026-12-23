import type { ITrack } from "./Track.types";
import type { LoadException } from "./REST.types";


/** Lavalink node options */
export type NodeOptions = {
    /** The node identifier */
    id?: string;
    /** The node hostname */
    hostname: string;
    /** The node port */
    port: number;
    /** Whether to use SSL/TLS or not */
    secure?: boolean;
    /** Whether to follow redirects or not (default: true) */
    followRedirects?: boolean;
    /** The node password */
    password?: string;
    /** Whether to resume the session after the client disconnects (default: true) */
    resuming?: boolean;
    /** The resume timeout, in seconds (default: 60s) */
    resumeTimeout?: number;
    /** The max number of retry attempts */
    maxRetryAttempts?: number;
    /** The interval between retry attempts */
    retryAttemptsInterval?: number;
};

/** Lavalink node stats */
export type NodeStats = {
    /** The amount of playing players */
    playingPlayers: number;
    /** The total player amount */
    players: number;
    /** The lavalink node uptime, in seconds */
    uptime: number;
    /** RAM stats, in bytes */
    memory: {
        reservable: number;
        used: number;
        free: number;
        allocated: number;
    };
    /** CPU stats, [0, 1] */
    cpu: {
        cores: number;
        systemLoad: number;
        lavalinkLoad: number;
    };
    /** Audio frame stats */
    frameStats?: {
        sent: number;
        nulled: number;
        deficit: number;
    };
};

/** Route planner API */
export type RoutePlannerStatus = {
    class: string | null;
    details: RoutePlannerDetails | null;
};

export type RoutePlannerDetails = {
    ipBlock: {
        type: string;
        size: string;
    };
    failingAddresses: Array<{
        address: string;
        failingTimestamp: number;
        failingTime: string;
    }>;
    blockIndex?: string;
    currentAddressIndex?: string;
};

/** Lavalink version */
export type version = string;

/** Lavalink Info */
export type Info = {
    version: {
        semver: string;
        major: number;
        minor: number;
        patch: number;
        preRelease: string | null;
    };
    buildTime: number;
    git: {
        branch: string;
        commit: string;
        commitTime: number;
    };
    jvm: string;
    lavaplayer: string;
    sourceManagers: string[];
    filters: string[];
    plugins: Array<{
        name: string;
        version: string;
    }>;
}

/** The first message of a node's WebSocket */
export interface ReadyPayload {
    op: 'ready';
    /** Whether the previous session was resumed, with its players */
    resumed: boolean;
    sessionId: string;
}

/** Lavalink node incoming payloads */
export interface PlayerEventPayload {
    op: 'event';
    type: 'TrackStartEvent' | 'TrackEndEvent' | 'TrackExceptionEvent' | 'TrackStuckEvent' | 'WebSocketClosedEvent';
    guildId: string;
}

export interface TrackStartEvent extends PlayerEventPayload {
    type: 'TrackStartEvent';
    track: string | ITrack;
}

/** The track end reasons that Lavalink v4 sends in a `TrackEndEvent`. */
export type TrackEndReason = 'finished' | 'loadFailed' | 'stopped' | 'replaced' | 'cleanup';

export interface TrackEndEvent extends PlayerEventPayload {
    type: 'TrackEndEvent';
    track: string | ITrack;
    reason: TrackEndReason;
}

export interface TrackExceptionEvent extends PlayerEventPayload {
    type: 'TrackExceptionEvent';
    track: ITrack;
    exception: LoadException;
}

export interface TrackStuckEvent extends PlayerEventPayload {
    type: 'TrackStuckEvent';
    track: string | ITrack;
    thresholdMs: number;
}

export interface WebSocketClosedEvent extends PlayerEventPayload {
    code: number;
    reason: string;
    byRemote: boolean;
}

export type PlayerState = {
    /** Unix timestamp when the position was picked */
    time: number;
    /** Track position in ms */
    position?: number;
    /** Whether the player is connected to discord voice gateway */
    connected: boolean;
};
