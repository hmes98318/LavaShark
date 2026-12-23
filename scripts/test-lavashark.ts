import assert from 'node:assert/strict';
import { test } from 'node:test';

import LavaShark from '../src/lib/LavaShark';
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
