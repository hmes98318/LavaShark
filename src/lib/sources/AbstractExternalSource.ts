import LavaShark from '../LavaShark';

import type { PlaylistInfo, SearchResult } from '../../@types';


export abstract class AbstractExternalSource {
    protected readonly lavashark: LavaShark;

    constructor(lavashark: LavaShark) {
        this.lavashark = lavashark;
    }

    abstract loadItem(query: string): Promise<SearchResult | null>;

    /** The search result of a failed lookup, whose message is the string form of `error` */
    protected handleErrorResult(error: { toString(): string }): SearchResult {
        return {
            loadType: 'error',
            playlistInfo: {} as PlaylistInfo,
            tracks: [],
            exception: {
                message: error.toString(),
                severity: 'suspicious',
                cause: ''
            }
        };
    }
}