/** No playable track was found for an `UnresolvedTrack` */
export default class ResolveError extends Error {
    constructor(uri: string, reason?: string);
}
