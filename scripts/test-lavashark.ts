import assert from 'node:assert/strict';
import { test } from 'node:test';

import LavaShark from '../src/lib/LavaShark';
import { NodeState } from '../src/lib/Node';
import Track from '../src/lib/queue/Track';
import { AbstractExternalSource } from '../src/lib/sources/AbstractExternalSource';

import type Node from '../src/lib/Node';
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
