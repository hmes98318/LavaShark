import { AbstractExternalSource } from './AbstractExternalSource';
import LavaShark from '../LavaShark';
import type { SearchResult } from '../../@types';
export default class Spotify extends AbstractExternalSource {
    static readonly SPOTIFY_REGEX: RegExp;
    private static readonly USER_AGENT;
    /**
     * Secrets URL from https://github.com/xyloflake/spot-secrets-go
     */
    private readonly SECRETS_URL;
    private readonly CACHE_DURATION;
    private readonly MAX_SECRETS_REFRESH_RETRIES;
    private cachedSecrets;
    private secretsCacheTime;
    private readonly auth;
    private readonly market;
    /** The anonymous token of the web player, and when to renew it */
    private token;
    private renewDate;
    /** The token of the client credentials, and when to renew it */
    private apiToken;
    private apiRenewDate;
    private partnerAppVersion;
    private partnerQueryHashes;
    constructor(lavashark: LavaShark, clientId?: string, clientSecret?: string, market?: string);
    loadItem(query: string): Promise<SearchResult | null>;
    /**
     * Asks the official API when there are credentials for it. What it does not answer, as it refuses every
     * request of an app whose owner has no Premium, is looked up without them.
     */
    private lookUp;
    getTrack(id: string): Promise<SearchResult>;
    private getApiTrack;
    getAlbum(id: string): Promise<SearchResult>;
    private getApiAlbum;
    getPlaylist(id: string): Promise<SearchResult>;
    private getApiPlaylist;
    getArtistTopTracks(id: string): Promise<SearchResult>;
    private getApiArtistTopTracks;
    private getPartnerTrack;
    private getPartnerPlaylist;
    private getPartnerAlbum;
    private getPartnerArtistTopTracks;
    private buildPartnerPlaylistResult;
    private buildPartnerTrack;
    private makePartnerRequest;
    private getPartnerQueryHash;
    private static getObject;
    private static getArray;
    private static getString;
    private static getNumber;
    private static firstObject;
    private static isObject;
    private buildTrack;
    private makeRequest;
    private renewToken;
    private getTokenFallback;
    private buildTokenUrl;
    private calculateToken;
    /**
     * Fetch the latest secrets from remote URL
     */
    private fetchSecretsFromRemote;
    /**
     * Get secrets (prioritize cache, re-fetch when expired)
     */
    private getSecrets;
    /**
     * Get first available secret from cache
     * Returns null if no secrets available
     */
    private getNextSecret;
    /**
     * Remove the failed secret from cache
     * Uses shift() to remove the first element
     */
    private removeCurrentSecret;
    /**
     * The function that generates an anonymous token is adapted from the iTsMaaT/discord-player-spotify repository.
     * Source: https://github.com/iTsMaaT/discord-player-spotify
     * Commit: ece41db6390e0f22eb8e6008e8892851425a0142
     *
     * The original code is licensed under the MIT License.
     */
    private getAccessTokenUrl;
    private getAnonymousToken;
    private getToken;
}
