/** An error status that Lavalink answered a REST request with */
export default class RESTError extends Error {
    readonly status: number;
    readonly path: string;
    /**
     * @param {number} status - The HTTP status code
     * @param {string} path - The requested path
     * @param {string} [detail] - What Lavalink said went wrong
     */
    constructor(status: number, path: string, detail?: string);
    /**
     * Whether the request itself was refused: a track Lavalink cannot read or play.
     * Other statuses are about the session or the node, so the same request can succeed later.
     */
    get isRefusal(): boolean;
}
