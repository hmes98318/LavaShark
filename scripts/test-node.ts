import assert from 'node:assert/strict';
import { test } from 'node:test';

import Node from '../src/lib/Node';
import Player, { RepeatMode } from '../src/lib/Player';

import type LavaShark from '../src/lib/LavaShark';
import type Track from '../src/lib/queue/Track';
import type { RESTController } from '../src/lib/rest/RESTController';
import type { TrackEndReason, UpdatePlayerOptions } from '../src/@types';


const GUILD = 'guild';

type EmittedEvent = {
    name: string;
    args: unknown[];
};

type Fixture = {
    node: Node;
    player: Player;
    events: EmittedEvent[];
    updates: UpdatePlayerOptions[];
};

/** Creates a track that only has the members which the node and the player read. */
function createStubTrack(name: string): Track {
    return { encoded: name, isStream: false } as unknown as Track;
}

/** Waits until the player has finished the work that a track end event starts. */
function flush(): Promise<void> {
    return new Promise(resolve => setImmediate(resolve));
}

/**
 * Creates a node and a player that is attached to it.
 * The node does not open a connection; its REST controller only records the player updates.
 */
async function createFixture(): Promise<Fixture> {
    const events: EmittedEvent[] = [];
    const updates: UpdatePlayerOptions[] = [];
    const players = new Map<string, Player>();

    const lavashark = {
        players,
        emit: (name: string, ...args: unknown[]) => {
            events.push({ name, args });
            return true;
        },
        bestNode: async () => node,
        sendWS: () => { },
    } as unknown as LavaShark;

    const node = new Node(lavashark, { id: 'stub', hostname: 'localhost', port: 2333, password: 'password' });
    node.rest = {
        updatePlayer: async (_guildId: string, options: UpdatePlayerOptions): Promise<void> => {
            updates.push(structuredClone(options));
        },
    } as unknown as RESTController;

    const player = new Player(lavashark, { guildId: GUILD, voiceChannelId: 'voice' });
    players.set(GUILD, player);

    // Player assigns its node asynchronously.
    await flush();

    return { node, player, events, updates };
}

/** Delivers a track end event the way the node's WebSocket does. */
function sendTrackEnd(node: Node, reason: TrackEndReason): void {
    const message = (node as unknown as { message: (event: { data: string }) => void }).message.bind(node);

    message({
        data: JSON.stringify({ op: 'event', type: 'TrackEndEvent', guildId: GUILD, track: {}, reason })
    });
}

/** Makes the player play `current` while `queued` waits in the queue. */
function startPlaying(player: Player, current: Track, queued: Track[]): void {
    player.current = current;
    player.playing = true;
    for (const track of queued) player.queue.add(track);
}

function emitted(events: EmittedEvent[], name: string): EmittedEvent[] {
    return events.filter(event => event.name === name);
}


test('replaced: the player keeps its state because the replacing track reports its own end', async () => {
    const { node, player, events, updates } = await createFixture();
    const current = createStubTrack('current');
    const queued = createStubTrack('queued');
    startPlaying(player, current, [queued]);

    sendTrackEnd(node, 'replaced');
    await flush();

    assert.equal(player.current, current);
    assert.deepEqual(player.queue.tracks, [queued]);
    assert.equal(player.playing, true);
    assert.equal(emitted(events, 'trackEnd').length, 0);
    assert.deepEqual(updates, []);
});

test('replaced: does not requeue the current track when the queue repeats', async () => {
    const { node, player } = await createFixture();
    const current = createStubTrack('current');
    const queued = createStubTrack('queued');
    startPlaying(player, current, [queued]);
    player.setRepeatMode(RepeatMode.QUEUE);

    sendTrackEnd(node, 'replaced');
    await flush();

    assert.deepEqual(player.queue.tracks, [queued]);
});

for (const reason of ['finished', 'stopped', 'loadFailed', 'cleanup'] as const) {
    test(`${reason}: reports the end and plays the next track`, async () => {
        const { node, player, events, updates } = await createFixture();
        const current = createStubTrack('current');
        const next = createStubTrack('next');
        startPlaying(player, current, [next]);

        sendTrackEnd(node, reason);
        await flush();

        assert.deepEqual(emitted(events, 'trackEnd').map(event => event.args), [[player, current, reason]]);
        assert.equal(player.current, next);
        assert.deepEqual(player.queue.tracks, []);
        assert.deepEqual(updates, [{ track: { encoded: 'next' }, position: 0 }]);
    });

    test(`${reason}: reports the end of the queue when no track is left`, async () => {
        const { node, player, events, updates } = await createFixture();
        startPlaying(player, createStubTrack('current'), []);

        sendTrackEnd(node, reason);
        await flush();

        assert.equal(player.current, null);
        assert.equal(emitted(events, 'queueEnd').length, 1);
        assert.deepEqual(updates, []);
    });
}

test('finished: plays the same track again when the track repeats', async () => {
    const { node, player, updates } = await createFixture();
    const current = createStubTrack('current');
    startPlaying(player, current, [createStubTrack('next')]);
    player.setRepeatMode(RepeatMode.TRACK);

    sendTrackEnd(node, 'finished');
    await flush();

    assert.equal(player.current, current);
    assert.deepEqual(updates, [{ track: { encoded: 'current' }, position: 0 }]);
});

test('finished: moves the track to the end of the queue when the queue repeats', async () => {
    const { node, player } = await createFixture();
    const current = createStubTrack('current');
    const next = createStubTrack('next');
    startPlaying(player, current, [next]);
    player.setRepeatMode(RepeatMode.QUEUE);

    sendTrackEnd(node, 'finished');
    await flush();

    assert.equal(player.current, next);
    assert.deepEqual(player.queue.tracks, [current]);
});

test('track end events of a player that belongs to another node are ignored', async () => {
    const { node, player, events, updates } = await createFixture();
    startPlaying(player, createStubTrack('current'), [createStubTrack('next')]);
    player.node = null;

    sendTrackEnd(node, 'stopped');
    await flush();

    assert.equal(emitted(events, 'trackEnd').length, 0);
    assert.deepEqual(updates, []);
});
