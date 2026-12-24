import Track from './Track';
import ResolveError from './ResolveError';
import LavaShark from '../LavaShark';
import { formatTime } from "../utils/formatTime";

import type { User } from 'discord.js';
import type { Timestamp } from '../../@types';


/** How many search results are compared by their length */
const CANDIDATES = 5;
/** A result this close in length, in milliseconds, is taken as the same recording */
const DURATION_TOLERANCE = 2000;
/** How far off the artist's own upload may be: a music video has an intro and an outro */
const ARTIST_TOLERANCE = 30000;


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
        let { track, failure } = await this.findTrack(this.query);

        if (!track && this.isrc) ({ track, failure } = await this.findTrack(`${this.author} - ${this.title}`));
        if (!track) throw new ResolveError(this.uri, failure);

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

    /** The search result for `query` that fits best, and why there is none when the node said so */
    private async findTrack(query: string): Promise<{ track: Track | null, failure?: string }> {
        const res = await this.lavashark.search(query, this.lavashark.unresolvedSearchSource);

        if (res.loadType !== 'search') return { track: null, failure: res.exception?.message ?? undefined };

        return { track: this.bestMatch(res.tracks as Track[]) };
    }

    /**
     * Picks from the first results, as the first one alone is often a remix, a cover or a live recording.
     * Uploads of the artist that are about as long as this track come before the other results; of those,
     * the best ranked one of the same length wins, else the nearest in length.
     */
    private bestMatch(tracks: Track[]): Track | null {
        const wanted = this.duration.value;
        const candidates = tracks.slice(0, CANDIDATES);

        if (!wanted || !candidates.length) return candidates[0] ?? null;

        const difference = (track: Track): number => Math.abs(track.duration.value - wanted);
        const artist = this.author.split(',')[0].trim().toLowerCase();
        const uploads = candidates.filter(track => track.author.toLowerCase().includes(artist) && difference(track) <= ARTIST_TOLERANCE);
        const pool = uploads.length ? uploads : candidates;

        return pool.find(track => difference(track) <= DURATION_TOLERANCE)
            ?? pool.reduce((nearest, track) => difference(track) < difference(nearest) ? track : nearest);
    }
}
