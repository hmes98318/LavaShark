import type { User } from 'discord.js';
import type { ITrack, Metadata, Timestamp } from '../../@types';
/** A track that Lavalink can play */
export default class Track {
    /** The identifier of the track at its source */
    readonly identifier: string;
    readonly uri: string;
    readonly title: string;
    readonly author: string;
    /** The length of the track; `0`, labelled `LIVE`, for a live stream */
    readonly duration: Timestamp;
    /** The source manager of Lavalink that loaded the track */
    readonly source: string;
    readonly isSeekable: boolean;
    /** Whether the track is a live stream */
    readonly isStream: boolean;
    /** Who asked for the track, set by `Player.addTracks` */
    requester: User | null;
    /** The position the track was loaded with, in milliseconds */
    position?: number;
    /** The base64 data that Lavalink plays the track from */
    encoded: string;
    /** The details of the `UnresolvedTrack` this track was resolved from */
    metadata?: Metadata;
    private readonly thumbnailUrl?;
    /**
     * @param {ITrack} data - A track as Lavalink returns it
     */
    constructor(data: ITrack);
    /** The artwork of the track, or `null` when its source has none */
    get thumbnail(): string | null;
    /** Sets who asked for the track */
    setRequester(requester: User | null): void;
}
