import Track from './Track';
import ResolveError from './ResolveError';
import LavaShark from '../LavaShark';
import { formatTime } from "../utils/formatTime";

import type { User } from 'discord.js';
import type { Timestamp } from '../../@types';


export default class UnresolvedTrack {
    public readonly title: string;
    public readonly author: string;
    public readonly duration: Timestamp;
    public readonly uri: string;
    public readonly source: string;

    public requester: User | null;

    private readonly isrc: string;
    private readonly lavashark: LavaShark;

    constructor(lavashark: LavaShark, title: string, author: string, duration?: number, uri?: string, source?: string, isrc?: string) {
        this.lavashark = lavashark;

        this.title = title;
        this.author = author;
        this.duration = {
            label: formatTime(duration ?? 0),
            value: duration ?? 0
        };
        this.uri = uri ?? '';
        this.source = source ?? 'Unknown';

        if (isrc && lavashark.useISRC) this.isrc = isrc;

        this.requester = null;
    }

    get query() {
        return this.isrc ? `"${this.isrc}"` : `${this.author} - ${this.title}`;
    }

    public async build(): Promise<Track> {
        // The ISRC finds the exact recording, the name is what is left when it finds none
        let track = await this.findTrack(this.query);

        if (!track && this.isrc) track = await this.findTrack(`${this.author} - ${this.title}`);
        if (!track) throw new ResolveError(this.uri);

        track.setRequester(this.requester);

        track.metadata = {
            title: this.title,
            author: this.author,
            duration: this.duration,
            uri: this.uri,
            source: this.source,
            isrc: this.isrc,
        };

        return track;
    }

    public setRequester(requester: User | null) {
        this.requester = requester;
    }

    /** The first search result for `query`, or `null` when there is none */
    private async findTrack(query: string): Promise<Track | null> {
        const res = await this.lavashark.search(query, this.lavashark.unresolvedSearchSource);

        return res.loadType === 'search' && res.tracks.length ? res.tracks[0] as Track : null;
    }
}
