import { fetch, parseMIMEType } from 'undici';

import RESTError from './RESTError';
import Node from '../Node';
import { REQUEST_TIMEOUT } from '../utils/requestTimeout';
import {
    DECODE_TRACK,
    DECODE_TRACKS,
    INFO,
    LOAD_TRACKS,
    PLAYER,
    SESSIONS,
    STATS,
    ROUTE_PLANNER_STATUS,
    ROUTE_PLANNER_FREE_ALL,
    ROUTE_PLANNER_FREE_ADDR,
    VERSION
} from './RESTPaths';

import type {
    Info,
    ITrack,
    LavalinkRESTError,
    LoadTracksResult,
    NodeStats,
    RequestOptions,
    RoutePlannerStatus,
    UpdatePlayerOptions,
} from '../../@types';
import type { Response } from 'undici';


export class RESTController {
    /** The session of the node's WebSocket, which player requests belong to */
    public sessionId: string | null = null;

    private readonly restUrl: string;

    constructor(private readonly node: Node) {
        this.restUrl = `http${node.options.secure ? 's' : ''}://${node.options.hostname}:${node.options.port}`;
    }

    /** The session id for a path. Lavalink answers 404 until the node has sent it. */
    private get session(): string {
        return this.sessionId ?? 'none';
    }

    public async decodeTrack(encodedTrack: string): Promise<ITrack> {
        return this.request({
            method: 'GET',
            path: DECODE_TRACK() + `?encodedTrack=${encodeURIComponent(encodedTrack)}`
        });
    }

    public async decodeTracks(encodedTracks: string[]): Promise<ITrack[]> {
        return this.request({
            method: 'POST',
            path: DECODE_TRACKS(),
            json: encodedTracks
        });
    }

    public async getRoutePlannerStatus(): Promise<RoutePlannerStatus> {
        return this.request({
            method: 'GET',
            path: ROUTE_PLANNER_STATUS()
        });
    }

    public async freeRoutePlannerAddress(address: string) {
        await this.request({
            method: 'POST',
            path: ROUTE_PLANNER_FREE_ADDR(),
            json: {
                address
            }
        });
    }

    public async freeAllRoutePlannerAddresses() {
        await this.request({
            method: 'POST',
            path: ROUTE_PLANNER_FREE_ALL()
        });
    }

    public async loadTracks(identifier: string): Promise<LoadTracksResult> {
        return this.request({
            method: 'GET',
            path: LOAD_TRACKS(identifier)
        });
    }

    public async updateSession(resuming: boolean, timeout?: number) {
        await this.request({
            method: 'PATCH',
            path: SESSIONS(this.session),
            json: {
                resuming,
                timeout
            }
        });
    }

    public async destroyPlayer(guildId: string) {
        await this.request({
            method: 'DELETE',
            path: PLAYER(this.session, guildId)
        });
    }

    public async updatePlayer(guildId: string, options: UpdatePlayerOptions) {
        const { noReplace, ...json } = options;

        await this.request({
            method: 'PATCH',
            path: PLAYER(this.session, guildId) + (noReplace ? '?noReplace=true' : ''),
            json
        });
    }

    public async version(): Promise<Buffer> {
        return this.request({
            method: 'GET',
            path: VERSION(),
        });
    }

    public async info(): Promise<Info> {
        return this.request({
            method: 'GET',
            path: INFO()
        });
    }

    public async stats(timeout?: number): Promise<NodeStats> {
        return this.request({
            method: 'GET',
            path: STATS(),
            timeout
        });
    }

    public async request<T = unknown>(options: RequestOptions): Promise<T> {
        const { method, path, json, timeout = REQUEST_TIMEOUT } = options;

        const headers: Record<string, string> = {
            ...options.headers,
            'authorization': this.node.options.password ?? 'youshallnotpass',
        };
        let body: string | null = null;

        if (json) {
            headers['Content-Type'] = 'application/json';
            body = JSON.stringify(json);
        }

        const res = await fetch(`${this.restUrl}${path}`, {
            method,
            headers,
            body,
            signal: AbortSignal.timeout(timeout)
        });

        if (res.status >= 400) {
            if (this.isJson(res)) {
                const error = await res.json() as LavalinkRESTError;

                throw new RESTError(res.status, error.path, `${error.error}: ${error.message}`);
            }
            throw new RESTError(res.status, path);
        }


        let resBody;

        if (res.status === 204) {
            resBody = null;
        }
        else if (this.isJson(res)) {
            resBody = await res.json();
        }
        else {
            resBody = Buffer.from(await res.arrayBuffer());
        }

        return resBody as T;
    }

    /** A proxy in front of the node may add parameters such as `charset` to the content type. */
    private isJson(res: Response): boolean {
        const mimeType = parseMIMEType(res.headers.get('content-type') ?? '');

        return mimeType !== 'failure' && mimeType.essence === 'application/json';
    }
}
