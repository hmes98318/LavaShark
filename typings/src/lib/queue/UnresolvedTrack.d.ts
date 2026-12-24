import Track from './Track';
import LavaShark from '../LavaShark';
import type { User } from 'discord.js';
import type { Timestamp } from '../../@types';
export default class UnresolvedTrack {
    readonly title: string;
    readonly author: string;
    readonly duration: Timestamp;
    readonly uri: string;
    readonly source: string;
    requester: User | null;
    private readonly isrc;
    private readonly lavashark;
    constructor(lavashark: LavaShark, title: string, author: string, duration?: number, uri?: string, source?: string, isrc?: string);
    get query(): string;
    build(): Promise<Track>;
    setRequester(requester: User | null): void;
    /** The search result for `query` that fits best, and why there is none when the node said so */
    private findTrack;
    /**
     * Picks from the first results, as the first one alone is often a remix, a cover or a live recording.
     * Uploads of the artist that are about as long as this track come before the other results; of those,
     * the best ranked one of the same length wins, else the nearest in length.
     */
    private bestMatch;
}
