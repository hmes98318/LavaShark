/** An error status that Lavalink answered a REST request with */
export default class RESTError extends Error {
    /**
     * @param {number} status - The HTTP status code
     * @param {string} path - The requested path
     * @param {string} [detail] - What Lavalink said went wrong
     */
    constructor(
        public readonly status: number,
        public readonly path: string,
        detail?: string
    ) {
        super(`Lavalink request failed with status code ${status}. Path: ${path}.${detail ? ` ERROR: ${detail}` : ''}`);
        this.name = 'RESTError';
    }

    /**
     * Whether the request itself was refused: a track Lavalink cannot read or play.
     * Other statuses are about the session or the node, so the same request can succeed later.
     */
    get isRefusal(): boolean {
        return this.status === 400 || this.status === 500;
    }
}
