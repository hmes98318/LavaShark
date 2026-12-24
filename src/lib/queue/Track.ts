import { formatTime } from "../utils/formatTime";

import type { User } from 'discord.js';
import type { ITrack, Metadata, Timestamp } from '../../@types';


/** A track that Lavalink can play */
export default class Track {
    /** The identifier of the track at its source */
    public readonly identifier: string;
    public readonly uri: string;
    public readonly title: string;
    public readonly author: string;
    /** The length of the track; `0`, labelled `LIVE`, for a live stream */
    public readonly duration: Timestamp;
    /** The source manager of Lavalink that loaded the track */
    public readonly source: string;
    public readonly isSeekable: boolean;
    /** Whether the track is a live stream */
    public readonly isStream: boolean;

    /** Who asked for the track, set by `Player.addTracks` */
    public requester: User | null;
    /** The position the track was loaded with, in milliseconds */
    public position?: number;
    /** The base64 data that Lavalink plays the track from */
    public encoded: string;
    /** The details of the `UnresolvedTrack` this track was resolved from */
    public metadata?: Metadata;

    private readonly thumbnailUrl?: string;

    /**
     * @param {ITrack} data - A track as Lavalink returns it
     */
    constructor(data: ITrack) {
        this.identifier = data.info.identifier;
        if (data.info.artworkUrl) this.thumbnailUrl = data.info.artworkUrl;
        this.isSeekable = data.info.isSeekable;
        this.author = data.info.author;
        // Lavalink gives a live stream the largest number there is as its length
        this.duration = data.info.isStream
            ? { label: 'LIVE', value: 0 }
            : { label: formatTime(data.info.length), value: data.info.length };
        this.isStream = data.info.isStream;
        this.source = data.info.sourceName ?? 'unknown';
        this.position = data.info.position;
        this.title = data.info.title;
        this.uri = data.info.uri;

        this.encoded = data.encoded;
    }

    /** The artwork of the track, or `null` when its source has none */
    get thumbnail(): string | null {
        if (this.thumbnailUrl) return this.thumbnailUrl;

        if (this.source === 'youtube') {
            return `https://img.youtube.com/vi/${this.identifier}/sddefault.jpg`;
        }

        return null;
    }

    /** Sets who asked for the track */
    public setRequester(requester: User | null): void {
        this.requester = requester;
    }
}
