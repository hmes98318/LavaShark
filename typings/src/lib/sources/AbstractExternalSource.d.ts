import LavaShark from '../LavaShark';
import type { SearchResult } from '../../@types';
export declare abstract class AbstractExternalSource {
    protected readonly lavashark: LavaShark;
    constructor(lavashark: LavaShark);
    abstract loadItem(query: string): Promise<SearchResult | null>;
    /** The search result of a failed lookup, whose message is the string form of `error` */
    protected handleErrorResult(error: {
        toString(): string;
    }): SearchResult;
}
