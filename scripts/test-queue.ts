import assert from 'node:assert/strict';
import { test } from 'node:test';

import { Queue } from '../src/lib/queue/Queue';

import type Track from '../src/lib/queue/Track';


function createQueue(...names: string[]): Queue {
    const queue = new Queue();
    for (const name of names) queue.add({ encoded: name } as unknown as Track);
    return queue;
}

function names(queue: Queue): string[] {
    return queue.tracks.map(track => (track as Track).encoded);
}


test('skipNTracks removes the next n tracks', () => {
    const queue = createQueue('a', 'b', 'c');

    queue.skipNTracks(0);
    assert.deepEqual(names(queue), ['a', 'b', 'c']);

    queue.skipNTracks(2);
    assert.deepEqual(names(queue), ['c']);
});

test('remove takes a range that includes its end', () => {
    const queue = createQueue('a', 'b', 'c', 'd', 'e');

    assert.equal(queue.remove(3, 4), true);
    assert.deepEqual(names(queue), ['a', 'b', 'c']);

    assert.equal(queue.remove(1, 1), true);
    assert.deepEqual(names(queue), ['a', 'c']);
});

test('remove refuses a range outside the queue', () => {
    const queue = createQueue('a', 'b');

    assert.equal(queue.remove(1, 2), false);
    assert.equal(queue.remove(1, 0), false);
    assert.deepEqual(names(queue), ['a', 'b']);
});

test('move shifts the tracks in between', () => {
    const queue = createQueue('a', 'b', 'c', 'd');

    assert.equal(queue.move(0, 2), true);
    assert.deepEqual(names(queue), ['b', 'c', 'a', 'd']);

    assert.equal(queue.move(3, 0), true);
    assert.deepEqual(names(queue), ['d', 'b', 'c', 'a']);
});

test('swap exchanges two tracks', () => {
    const queue = createQueue('a', 'b', 'c', 'd');

    assert.equal(queue.swap(0, 2), true);
    assert.deepEqual(names(queue), ['c', 'b', 'a', 'd']);
});

test('move and swap refuse an index outside the queue', () => {
    const queue = createQueue('a', 'b');

    for (const index of [-1, 2, 0.5]) {
        assert.equal(queue.move(0, index), false);
        assert.equal(queue.swap(index, 0), false);
    }
    assert.deepEqual(names(queue), ['a', 'b']);
});
