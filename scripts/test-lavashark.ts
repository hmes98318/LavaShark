import assert from 'node:assert/strict';
import { test } from 'node:test';

import LavaShark from '../src/lib/LavaShark';
import { NodeState } from '../src/lib/Node';
import Track from '../src/lib/queue/Track';
import { formatTime } from '../src/lib/utils/formatTime';
import AppleMusic from '../src/lib/sources/AppleMusic';
import { AbstractExternalSource } from '../src/lib/sources/AbstractExternalSource';

import type Node from '../src/lib/Node';
import type Player from '../src/lib/Player';
import type { ITrack, LoadTracksResult, SearchResult } from '../src/@types';


const TRACK: ITrack = {
    encoded: 'encoded-track',
    info: {
        identifier: 'id', title: 'title', author: 'author', length: 1000, position: 0,
        isSeekable: true, isStream: false, uri: 'https://example.com/track', sourceName: 'http'
    }
} as ITrack;

/** Creates a client whose node answers from the given values. */
function createClient(answer?: LoadTracksResult): LavaShark {
    const lavashark = new LavaShark({
        nodes: [{ hostname: 'localhost', port: 2333 }],
        sendWS: () => { },
        disabledSources: ['SPOTIFY', 'APPLE_MUSIC', 'DEEZER']
    });
    const node = {
        rest: {
            loadTracks: async () => answer,
            decodeTrack: async () => TRACK,
        },
    } as unknown as Node;
    lavashark.bestNode = async () => node;

    return lavashark;
}


test('a failed search carries the exception and no tracks', async () => {
    const exception = { message: 'blocked', severity: 'common', cause: 'cause' } as const;
    const result = await createClient({ loadType: 'error', data: exception }).search('query');

    assert.deepEqual(result, { loadType: 'error', tracks: [], exception });
});

test('an empty search has no tracks', async () => {
    const result = await createClient({ loadType: 'empty', data: {} }).search('query');

    assert.deepEqual(result, { loadType: 'empty', tracks: [] });
});

test('a playlist carries its name and the sum of the durations', async () => {
    const result = await createClient({
        loadType: 'playlist',
        data: { info: { name: 'list', selectedTrack: -1 }, pluginInfo: {}, tracks: [TRACK, TRACK] }
    }).search('https://example.com/list');

    assert.deepEqual(result.playlistInfo, { name: 'list', duration: 2000, selectedTrack: -1 });
    assert.equal(result.tracks.length, 2);
});

for (const [query, identifier] of [
    ['never gonna', 'ytsearch:never gonna'],
    ['https://example.com/track', 'https://example.com/track'],
    ['spsearch:never gonna', 'spsearch:never gonna'],
    ['ytmsearch:never gonna', 'ytmsearch:never gonna'],
    ['dzisrc:GBARL9300135', 'dzisrc:GBARL9300135'],
    ['sprec:mix:track:id', 'sprec:mix:track:id'],
    ['ftts://hello', 'ftts://hello'],
    ['research: a song', 'ytsearch:research: a song'],
] as const) {
    test(`search() asks the node for ${identifier} when given ${query}`, async () => {
        const lavashark = createClient();
        const asked: string[] = [];
        lavashark.bestNode = async () => ({
            rest: { loadTracks: async (value: string) => { asked.push(value); return { loadType: 'empty', data: {} }; } }
        }) as unknown as Node;

        await lavashark.search(query);

        assert.deepEqual(asked, [identifier]);
    });
}

test('decodeTrack returns the track with its details', async () => {
    const track = await createClient().decodeTrack('encoded-track');

    assert.equal(track.encoded, 'encoded-track');
    assert.equal(track.title, 'title');
    assert.equal(track.duration.value, 1000);
});

test('a track takes its artwork from artworkUrl', () => {
    const withArtwork = new Track({ ...TRACK, info: { ...TRACK.info, sourceName: 'soundcloud', artworkUrl: 'https://example.com/art.jpg' } });
    const without = new Track({ ...TRACK, info: { ...TRACK.info, sourceName: 'soundcloud', artworkUrl: null } });

    assert.equal(withArtwork.thumbnail, 'https://example.com/art.jpg');
    assert.equal(without.thumbnail, null);
});

test('a live stream has no length', () => {
    const track = new Track({ ...TRACK, info: { ...TRACK.info, isStream: true, isSeekable: false, length: 2 ** 63 } });

    assert.deepEqual(track.duration, { value: 0, label: 'LIVE' });
});

test('nodes that would share an identifier are refused', () => {
    const node = { hostname: 'localhost', port: 2333 };

    assert.throws(() => new LavaShark({ nodes: [node, { ...node, port: 2334 }], sendWS: () => { } }), /unique/);
    assert.throws(() => new LavaShark({ nodes: [{ ...node, id: 'a' }, { ...node, id: 'a' }], sendWS: () => { } }), /unique/);
    assert.equal(new LavaShark({ nodes: [{ ...node, id: 'a' }, { ...node, id: 'b' }], sendWS: () => { } }).nodes.length, 2);
});

test('a resume timeout has to be a positive number of seconds', () => {
    for (const resumeTimeout of [0, -1, 1.5]) {
        assert.throws(() => new LavaShark({ nodes: [{ hostname: 'localhost', port: 2333, resumeTimeout }], sendWS: () => { } }), /resumeTimeout/);
    }
});

test('destroy() and shutdown() do not reject when nothing listens for errors', async () => {
    const { lavashark, nodes } = createClientWithNodes(answers);
    const fails = async (): Promise<never> => { throw new Error('down'); };
    nodes[0].rest = { stats: answers, destroyPlayer: fails, updateSession: fails } as unknown as Node['rest'];
    nodes[0].disconnect = () => { };
    const player = lavashark.createPlayer({ guildId: 'guild', voiceChannelId: 'voice' });
    await new Promise(resolve => setImmediate(resolve));

    await player.destroy();
    await lavashark.shutdown();
});

test('a reconnect that did not connect is not reported as done', async (context) => {
    context.mock.timers.enable({ apis: ['setInterval'] });
    const { lavashark, nodes } = createClientWithNodes(answers);
    const messages: string[] = [];
    lavashark.on('debug', (message) => messages.push(message));
    lavashark.on('warn', (_node, message) => messages.push(message));
    nodes[0].state = NodeState.DISCONNECTED;
    nodes[0].reconnect = async () => false;

    (lavashark as unknown as { keepCheckNodesState: () => void }).keepCheckNodesState();
    context.mock.timers.tick(5 * 60 * 1000);
    await new Promise(resolve => setImmediate(resolve));

    assert.ok(!messages.some(message => message.includes('Successfully')));
    assert.ok(messages.some(message => message.includes('Failed to reconnect')));
});

test('a time of more than a day keeps its hours', () => {
    assert.equal(formatTime(86_400_000 + 300_000), '1d 00:05:00');
    assert.equal(formatTime(300_000), '05:00');
});

test('the voice token is not part of a debug message', () => {
    const lavashark = createClient();
    const messages: string[] = [];
    lavashark.on('debug', (message) => messages.push(message));
    lavashark.players.set('guild', { guildId: 'guild', node: {}, voiceState: {} } as unknown as Player);

    lavashark.handleVoiceUpdate({
        op: 0, t: 'VOICE_SERVER_UPDATE',
        d: { guild_id: 'guild', token: 'secret-voice-token', endpoint: 'endpoint' }
    });

    assert.ok(messages.some(message => message.includes('endpoint')));
    assert.ok(!messages.some(message => message.includes('secret-voice-token')));
});

test('a music source that throws gives a failed search', async () => {
    class BrokenSource extends AbstractExternalSource {
        public async loadItem(): Promise<SearchResult> {
            throw new SyntaxError('Unexpected token');
        }
    }

    const lavashark = createClient();
    lavashark.addExternalSource(new BrokenSource(lavashark));

    assert.deepEqual(await lavashark.search('query'), {
        loadType: 'error',
        tracks: [],
        exception: { message: 'SyntaxError: Unexpected token', severity: 'suspicious', cause: '' }
    });
});

test('an Apple Music song link loads that song', async () => {
    const lavashark = new LavaShark({
        nodes: [{ hostname: 'localhost', port: 2333 }],
        sendWS: () => { },
        disabledSources: ['SPOTIFY', 'DEEZER']
    });
    const found: SearchResult = { loadType: 'track', tracks: [] };
    const asked: string[][] = [];
    const source = (lavashark as unknown as { externalSources: AppleMusic[] }).externalSources[0];
    source.getTrack = async (id, storefront) => {
        asked.push([id, storefront]);
        return found;
    };

    assert.equal(await lavashark.search('https://music.apple.com/us/song/name/1440857781'), found);
    assert.deepEqual(asked, [['1440857781', 'us']]);
});

test('addExternalSource accepts an external source only', async () => {
    const found: SearchResult = { loadType: 'search', tracks: [] };

    class CustomSource extends AbstractExternalSource {
        public async loadItem(): Promise<SearchResult> {
            return found;
        }
    }

    const lavashark = createClient();

    assert.throws(() => lavashark.addExternalSource({} as AbstractExternalSource), TypeError);
    lavashark.addExternalSource(new CustomSource(lavashark));
    assert.equal(await lavashark.search('query'), found);
});

/** Creates a client with connected nodes whose stats come from the given functions, in order of their load. */
function createClientWithNodes(...stats: Array<() => Promise<unknown>>): { lavashark: LavaShark; nodes: Node[] } {
    const lavashark = new LavaShark({
        nodes: stats.map((_, index) => ({ id: `node-${index}`, hostname: 'localhost', port: 2333 })),
        sendWS: () => { },
        disabledSources: ['SPOTIFY', 'APPLE_MUSIC', 'DEEZER']
    });
    const nodes = [...lavashark.nodes];

    nodes.forEach((node, index) => {
        node.state = NodeState.CONNECTED;
        node.rest = { stats: stats[index] } as unknown as Node['rest'];
        Object.defineProperty(node, 'totalPenalties', { get: () => index });
        node.disconnect = () => assert.fail('a slow node must stay connected');
    });

    return { lavashark, nodes };
}

const answers = async (): Promise<unknown> => ({});
const fails = async (): Promise<unknown> => { throw new Error('timed out'); };

test('a ping that fails reports -1 and leaves the node connected', async () => {
    const { lavashark, nodes } = createClientWithNodes(fails);

    assert.deepEqual(await lavashark.nodesPing(), [-1]);
    assert.equal(await lavashark.bestNode(), nodes[0]);
});

test('bestNode passes over a node that does not answer, without reordering the nodes', async () => {
    const { lavashark, nodes } = createClientWithNodes(fails, answers);
    lavashark.nodes.reverse();

    assert.equal(await lavashark.bestNode(), nodes[1]);
    assert.equal(await lavashark.bestNode(), nodes[1]);
    assert.deepEqual(lavashark.nodes, [nodes[1], nodes[0]]);
});

test('bestNode takes the least loaded node when none answers', async () => {
    const { lavashark, nodes } = createClientWithNodes(fails, fails);

    assert.equal(await lavashark.bestNode(), nodes[0]);
});
