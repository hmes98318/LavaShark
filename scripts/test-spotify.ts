import assert from 'node:assert/strict';
import { test } from 'node:test';

import { MockAgent, setGlobalDispatcher } from 'undici';

import Spotify from '../src/lib/sources/Spotify';

import type LavaShark from '../src/lib/LavaShark';


const lavashark = { emit: () => true, useISRC: false } as unknown as LavaShark;

/** A track as the Web API describes it. */
function apiTrack(name: string): object {
    return { type: 'track', is_local: false, name, artists: [{ name: 'artist' }], external_urls: { spotify: name }, duration_ms: 1000 };
}

/** A playlist entry; `null` stands for a track that Spotify has removed. */
function entry(name: string | null): unknown {
    return { item: name && apiTrack(name) };
}

/** Creates a source with credentials that serves the entries in pages of `size`, and notes what it was asked. */
function createPlaylistSource(entries: unknown[], size: number): { source: Spotify, asked: string[] } {
    const source = new Spotify(lavashark, 'client', 'secret', 'TW');
    const asked: string[] = [];

    (source as unknown as { makeRequest: (endpoint: string) => Promise<unknown> }).makeRequest = async (endpoint) => {
        assert.ok(asked.push(endpoint) <= entries.length, 'the paging does not end');

        const offset = Number(/offset=(\d+)/.exec(endpoint)?.[1] ?? 0);
        const page = { items: entries.slice(offset, offset + size), next: offset + size < entries.length ? 'more' : null };

        return endpoint.includes('offset=') ? page : { name: 'playlist', items: page };
    };

    return { source, asked };
}

test('removed tracks do not move the pages of a playlist', async () => {
    const { source, asked } = createPlaylistSource(['a', null, 'c', 'd', null, null, 'g'].map(entry), 2);

    const result = await source.getPlaylist('id');

    assert.deepEqual(result.tracks.map(track => track.title), ['a', 'c', 'd', 'g']);
    assert.deepEqual(asked, [
        'playlists/id?market=TW',
        'playlists/id/items?offset=2&market=TW',
        'playlists/id/items?offset=4&market=TW',
        'playlists/id/items?offset=6&market=TW'
    ]);
});

test('podcast episodes and local files of a playlist are left out', async () => {
    const episode = { item: { type: 'episode', name: 'episode' } };
    const localFile = { item: { ...apiTrack('local'), is_local: true, external_urls: {}, duration_ms: null } };
    const { source } = createPlaylistSource([entry('a'), episode, localFile, entry('b')], 4);

    const result = await source.getPlaylist('id');

    assert.deepEqual(result.tracks.map(track => track.title), ['a', 'b']);
});

test('a playlist whose items the app cannot access is looked up without the credentials', async () => {
    const { source, messages } = createFallbackSource();
    Object.assign(source, {
        makeRequest: async () => ({ name: 'playlist' }),
        getPartnerPlaylist: async () => ({ loadType: 'playlist', tracks: ['anonymous'] })
    });

    assert.deepEqual((await source.getPlaylist('id')).tracks, ['anonymous']);
    assert.match(messages.join('\n'), /not accessible to the app/);
});

test('the pages of an album are asked for in the configured market', async () => {
    const source = new Spotify(lavashark, 'client', 'secret', 'TW');
    const asked: string[] = [];
    Object.assign(source, {
        makeRequest: async (endpoint: string) => {
            asked.push(endpoint);
            const page = { items: [apiTrack(`track ${asked.length}`)], next: asked.length < 2 ? 'more' : null };

            return endpoint.includes('offset=') ? page : { name: 'album', tracks: page };
        }
    });

    const result = await source.getAlbum('id');

    assert.deepEqual(result.tracks.map(track => track.title), ['track 1', 'track 2']);
    assert.deepEqual(asked, ['albums/id?market=TW', 'albums/id/tracks?offset=1&limit=50&market=TW']);
});

test('an artist without top tracks gives an empty playlist', async () => {
    const source = new Spotify(lavashark, 'client', 'secret');
    (source as unknown as { makeRequest: () => Promise<unknown> }).makeRequest = async () => ({ tracks: [] });

    const result = await source.getArtistTopTracks('id');

    assert.equal(result.loadType, 'playlist');
    assert.deepEqual(result.tracks, []);
});

/** Lets a mock answer the token and the Web API requests of a source with credentials. */
function mockCredentialApi(tokenReplies: Array<{ statusCode: number; data: object }>): { sent: string[] } {
    const agent = new MockAgent();
    agent.disableNetConnect();
    setGlobalDispatcher(agent);
    const sent: string[] = [];

    for (const reply of tokenReplies) {
        agent.get('https://accounts.spotify.com')
            .intercept({ path: '/api/token', method: 'POST', body: 'grant_type=client_credentials' })
            .reply(reply.statusCode, reply.data);
    }
    agent.get('https://api.spotify.com').intercept({ path: '/v1/tracks/id?market=US' }).reply((options) => {
        sent.push((options.headers as Record<string, string>).Authorization);

        return { statusCode: 200, data: apiTrack('title') };
    });

    return { sent };
}

/** Lets the source answer lookups without credentials by itself, and notes what it says about them. */
function createFallbackSource(): { source: Spotify, messages: string[] } {
    const messages: string[] = [];
    const client = { emit: (_event: string, message: string) => messages.push(message), useISRC: false } as unknown as LavaShark;
    const source = new Spotify(client, 'client', 'secret');
    (source as unknown as { getPartnerTrack: () => Promise<unknown> }).getPartnerTrack = async () => ({ loadType: 'track', tracks: ['anonymous'] });

    return { source, messages };
}

test('a token request that failed is made again', async () => {
    const { sent } = mockCredentialApi([
        { statusCode: 503, data: { error: 'server_error' } },
        { statusCode: 200, data: { token_type: 'Bearer', access_token: 'good', expires_in: 3600 } }
    ]);
    const { source, messages } = createFallbackSource();

    assert.deepEqual((await source.getTrack('id')).tracks, ['anonymous']);
    const result = await source.getTrack('id');

    assert.deepEqual(result.tracks.map(track => track.title), ['title']);
    assert.deepEqual(sent, ['Bearer good']);
    assert.match(messages.join('\n'), /HTTP 503 server_error/);
});

test('a lookup that the official API refuses is made without the credentials', async () => {
    const agent = new MockAgent();
    agent.disableNetConnect();
    setGlobalDispatcher(agent);
    agent.get('https://api.spotify.com').intercept({ path: '/v1/tracks/id?market=US' })
        .reply(403, 'Active premium subscription required');
    let partnerToken = '';
    agent.get('https://api-partner.spotify.com').intercept({ path: '/pathfinder/v1/query', method: 'POST' }).reply((options) => {
        partnerToken = (options.headers as Record<string, string>).Authorization;

        return { statusCode: 200, data: { data: { trackUnion: TRACK } } };
    });
    const messages: string[] = [];
    const client = { emit: (_event: string, message: string) => messages.push(message), useISRC: false } as unknown as LavaShark;
    const source = new Spotify(client, 'client', 'secret');
    Object.assign(source, {
        apiToken: 'Bearer official',
        apiRenewDate: Date.now() + 60_000,
        token: 'Bearer anonymous',
        renewDate: Date.now() + 60_000,
        partnerAppVersion: 'version',
        partnerQueryHashes: new Map([['getTrack', 'a'.repeat(64)]])
    });

    const result = await source.getTrack('id');

    assert.deepEqual(result.tracks.map(track => track.title), ['title']);
    assert.equal(partnerToken, 'Bearer anonymous');
    assert.match(messages.join('\n'), /HTTP 403: Active premium subscription required/);
});

const OLD_HASH = 'a'.repeat(64);
const NEW_HASH = 'b'.repeat(64);
const TRACK = { name: 'title', uri: 'spotify:track:id', duration: { totalMilliseconds: 1000 } };

/** Creates a source without credentials that knows an outdated query hash, and a mock of Spotify. */
function createAnonymousSource(): { source: Spotify; agent: MockAgent } {
    const agent = new MockAgent();
    agent.disableNetConnect();
    setGlobalDispatcher(agent);

    const source = new Spotify(lavashark);
    Object.assign(source, {
        token: 'Bearer token',
        renewDate: Date.now() + 60_000,
        partnerAppVersion: 'old',
        partnerQueryHashes: new Map([['getTrack', OLD_HASH]])
    });

    return { source, agent };
}

/** Lets the mock serve a web player that carries the new query hash. */
function serveWebPlayer(agent: MockAgent): void {
    const config = Buffer.from(JSON.stringify({ clientVersion: 'new' })).toString('base64');
    const bundle = 'https://open.spotifycdn.com/cdn/build/web-player/web-player.abc123.js';

    agent.get('https://open.spotify.com').intercept({ path: '/' })
        .reply(200, `<script id="appServerConfig" type="text/plain">${config}</script><script src="${bundle}"></script>`);
    agent.get('https://open.spotifycdn.com').intercept({ path: '/cdn/build/web-player/web-player.abc123.js' })
        .reply(200, `"getTrack","query","${NEW_HASH}"`);
}

/** Lets the mock answer partner queries, and only knows the hashes that are given. */
function servePartnerApi(agent: MockAgent, known: string[], times: number): string[] {
    const asked: string[] = [];

    agent.get('https://api-partner.spotify.com').intercept({ path: '/pathfinder/v1/query', method: 'POST' })
        .reply((options) => {
            const hash = JSON.parse(String(options.body)).extensions.persistedQuery.sha256Hash as string;
            asked.push(hash);

            // Spotify answers a query it does not know with a 401 and no body
            return known.includes(hash)
                ? { statusCode: 200, data: JSON.stringify({ data: { trackUnion: TRACK } }) }
                : { statusCode: 401, data: '' };
        })
        .times(times);

    return asked;
}

test('a query hash that Spotify no longer knows is loaded again', async () => {
    const { source, agent } = createAnonymousSource();
    serveWebPlayer(agent);
    const asked = servePartnerApi(agent, [NEW_HASH], 2);

    const result = await source.getTrack('id');

    assert.equal(result.loadType, 'track');
    assert.deepEqual(asked, [OLD_HASH, NEW_HASH]);
});

test('a query that keeps being rejected is retried once', async () => {
    const { source, agent } = createAnonymousSource();
    serveWebPlayer(agent);
    const asked = servePartnerApi(agent, [], 2);

    const result = await source.getTrack('id');

    assert.equal(result.loadType, 'error');
    assert.equal(asked.length, 2);
});
