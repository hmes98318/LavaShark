import assert from 'node:assert/strict';
import { test } from 'node:test';

import Node from '../src/lib/Node';
import Player, { RepeatMode } from '../src/lib/Player';
import RESTError from '../src/lib/rest/RESTError';
import UnresolvedTrack from '../src/lib/queue/UnresolvedTrack';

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
    /** Decides what the node answers to a player update */
    respond: { to: (options: UpdatePlayerOptions) => Promise<void> | void };
    search: { run: (query: string) => Promise<unknown> };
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
    const respond: Fixture['respond'] = { to: () => { } };
    const search: Fixture['search'] = { run: async () => ({ loadType: 'empty', tracks: [] }) };

    const lavashark = {
        players,
        useISRC: false,
        search: (query: string) => search.run(query),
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
            await respond.to(options);
        },
    } as unknown as RESTController;

    const player = new Player(lavashark, { guildId: GUILD, voiceChannelId: 'voice' });
    players.set(GUILD, player);

    // Player assigns its node asynchronously.
    await flush();

    return { node, player, events, updates, respond, search };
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


/** Delivers a player event the way the node's WebSocket does. */
function sendEvent(node: Node, payload: Record<string, unknown>): void {
    const message = (node as unknown as { message: (event: { data: string }) => void }).message.bind(node);

    message({ data: JSON.stringify({ op: 'event', guildId: GUILD, ...payload }) });
}

function sendException(node: Node, name: string): void {
    sendEvent(node, {
        type: 'TrackExceptionEvent',
        track: { encoded: name, info: { identifier: name, title: name, length: 1000 } },
        exception: { message: 'boom', severity: 'fault', cause: '404' }
    });
}

/** The names of the tracks the `trackException` events carried. */
function failed(events: EmittedEvent[]): string[] {
    return emitted(events, 'trackException').map(event => {
        const track = event.args[1] as Track;
        return track.title ?? track.encoded;
    });
}

/** The tracks the node was asked to play; `null` is a request to stop. */
function sent(updates: UpdatePlayerOptions[]): Array<string | null | undefined> {
    return updates.map(update => update.track?.encoded);
}

function refuse(...names: string[]) {
    return (options: UpdatePlayerOptions) => {
        if (names.includes(options.track?.encoded ?? '')) throw new RESTError(500, '/player');
    };
}


test('a refused track is reported and the next one plays', async () => {
    const { node, player, events, updates, respond } = await createFixture();
    startPlaying(player, createStubTrack('current'), [createStubTrack('refused'), createStubTrack('next')]);
    respond.to = refuse('refused');

    sendTrackEnd(node, 'finished');
    await flush();

    assert.deepEqual(sent(updates), ['refused', 'next']);
    assert.deepEqual(failed(events), ['refused']);
    assert.equal(player.current?.encoded, 'next');
    assert.equal(player.playing, true);
});

test('the queue ends once when every track left is refused', async () => {
    const { player, events, respond } = await createFixture();
    player.queue.add(createStubTrack('one'));
    player.queue.add(createStubTrack('two'));
    respond.to = refuse('one', 'two');

    await player.play();

    assert.deepEqual(failed(events), ['one', 'two']);
    assert.equal(emitted(events, 'queueEnd').length, 1);
    assert.equal(player.current, null);
    assert.equal(player.playing, false);
});

for (const [label, error] of [['cannot be reached', new TypeError('fetch failed')], ['lost the session', new RESTError(404, '/player')]] as const) {
    test(`the track is kept when the node ${label}`, async () => {
        const { node, player, events, respond } = await createFixture();
        startPlaying(player, createStubTrack('current'), [createStubTrack('next'), createStubTrack('later')]);
        respond.to = () => { throw error; };

        sendTrackEnd(node, 'finished');
        await flush();

        assert.equal(player.current?.encoded, 'next');
        assert.equal(player.queue.size, 1);
        assert.equal(player.playing, false);
        assert.deepEqual(failed(events), []);
        assert.deepEqual(emitted(events, 'error').map(event => event.args[1]), [error]);
    });
}

test('play rejects when the node cannot be reached', async () => {
    const { player, respond } = await createFixture();
    player.queue.add(createStubTrack('one'));
    respond.to = () => { throw new TypeError('fetch failed'); };

    await assert.rejects(player.play(), /fetch failed/);
    assert.equal(player.current?.encoded, 'one');
});

test('play rejects when there is nothing to play', async () => {
    const { player } = await createFixture();

    await assert.rejects(player.play(), /The queue is empty/);
});

test('a track that cannot be resolved is reported and the next one plays', async () => {
    const { player, events, updates } = await createFixture();
    const lavashark = (player as unknown as { lavashark: LavaShark }).lavashark;
    player.queue.add(new UnresolvedTrack(lavashark, 'gone', 'author'));
    player.queue.add(createStubTrack('next'));

    await player.play();

    assert.deepEqual(failed(events), ['gone']);
    assert.deepEqual(sent(updates), ['next']);
});

test('a track stays queued when its search fails', async () => {
    const { player, events, search } = await createFixture();
    const lavashark = (player as unknown as { lavashark: LavaShark }).lavashark;
    const track = new UnresolvedTrack(lavashark, 'title', 'author');
    player.queue.add(track);
    search.run = async () => { throw new Error('No connected nodes!'); };

    await assert.rejects(player.play(), /No connected nodes/);

    assert.deepEqual(player.queue.tracks, [track]);
    assert.deepEqual(failed(events), []);
});

test('calls made while a track is starting join it', async () => {
    const { player, updates } = await createFixture();
    player.queue.add(createStubTrack('one'));
    player.queue.add(createStubTrack('two'));

    await Promise.all([player.play(), player.play()]);

    assert.deepEqual(sent(updates), ['one']);
    assert.equal(player.queue.size, 1);
});

test('a track that ends before the node answered its request is moved past', async () => {
    const { node, player, updates, respond } = await createFixture();
    player.queue.add(createStubTrack('short'));
    player.queue.add(createStubTrack('next'));
    respond.to = async (options) => {
        if (options.track?.encoded !== 'short') return;

        // The event arrives over the WebSocket while the request is still unanswered
        await flush();
        sendTrackEnd(node, 'loadFailed');
        await flush();
    };

    await player.play();
    await flush();

    assert.deepEqual(sent(updates), ['short', 'next']);
    assert.equal(player.current?.encoded, 'next');
    assert.equal(player.playing, true);
});

for (const [mode, label] of [[RepeatMode.TRACK, 'track'], [RepeatMode.QUEUE, 'queue']] as const) {
    test(`a track with an exception is not repeated by ${label} repeat`, async () => {
        const { node, player, events, updates } = await createFixture();
        startPlaying(player, createStubTrack('bad'), [createStubTrack('next')]);
        player.setRepeatMode(mode);

        sendException(node, 'bad');
        sendTrackEnd(node, 'finished');
        await flush();

        assert.deepEqual(failed(events), ['bad']);
        // Lavalink ends the track itself, so nothing asks it to stop
        assert.deepEqual(sent(updates), ['next']);
        assert.deepEqual(player.queue.tracks, []);
    });
}

test('an exception after the end of its track names that track and leaves the next one alone', async () => {
    const { node, player, events, updates } = await createFixture();
    const bad = createStubTrack('bad');
    startPlaying(player, bad, [createStubTrack('next')]);

    sendTrackEnd(node, 'finished');
    await flush();
    sendException(node, 'bad');
    await flush();

    assert.equal(emitted(events, 'trackException')[0]?.args[1], bad);
    assert.deepEqual(sent(updates), ['next']);

    player.setRepeatMode(RepeatMode.TRACK);
    sendTrackEnd(node, 'finished');
    await flush();

    assert.deepEqual(sent(updates), ['next', 'next']);
});

test('a late exception takes its track out of a repeating queue', async () => {
    const { node, player } = await createFixture();
    startPlaying(player, createStubTrack('bad'), [createStubTrack('next')]);
    player.setRepeatMode(RepeatMode.QUEUE);

    sendTrackEnd(node, 'finished');
    await flush();
    sendException(node, 'bad');

    assert.deepEqual(player.queue.tracks, []);
    assert.equal(player.current?.encoded, 'next');
});

test('a late exception of a repeated track stops the repeating', async () => {
    const { node, player, updates } = await createFixture();
    startPlaying(player, createStubTrack('bad'), [createStubTrack('next')]);
    player.setRepeatMode(RepeatMode.TRACK);

    sendTrackEnd(node, 'finished');
    await flush();
    sendException(node, 'bad');
    sendTrackEnd(node, 'finished');
    await flush();

    assert.deepEqual(sent(updates), ['bad', 'next']);
});

test('an exception of a paused track stops it, so that the next one plays', async () => {
    const { node, player, updates } = await createFixture();
    startPlaying(player, createStubTrack('bad'), [createStubTrack('next')]);
    player.paused = true;

    sendException(node, 'bad');
    await flush();
    sendTrackEnd(node, 'stopped');
    await flush();

    assert.deepEqual(sent(updates), [null, 'next']);
    assert.equal(player.paused, false);
});

test('a player destroyed while a track is resolved plays nothing', async () => {
    const { player, events, updates, search } = await createFixture();
    const lavashark = (player as unknown as { lavashark: LavaShark }).lavashark;
    player.queue.add(new UnresolvedTrack(lavashark, 'title', 'author'));
    search.run = async () => {
        player.destroy();
        return { loadType: 'search', tracks: [{ encoded: 'found', setRequester: () => { } }] };
    };
    (player as unknown as { disconnect: () => void }).disconnect = () => { };
    player.node = null;

    await player.play().catch(() => { });

    assert.deepEqual(sent(updates), []);
    assert.equal(emitted(events, 'queueEnd').length, 0);
});

test('a player made without a connected node reports no unhandled rejection', async () => {
    const lavashark = {
        emit: () => true,
        bestNode: async () => { throw new Error('No connected nodes!'); },
    } as unknown as LavaShark;

    const player = new Player(lavashark, { guildId: GUILD, voiceChannelId: 'voice' });
    await flush();

    assert.equal(player.node, null);
});
