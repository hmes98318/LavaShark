import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createServer } from 'node:http';
import { test } from 'node:test';

import { WebSocketServer } from 'ws';

import LavaShark from '../src/lib/LavaShark';
import Node, { NodeState } from '../src/lib/Node';
import Player, { ConnectionState, RepeatMode } from '../src/lib/Player';
import RESTError from '../src/lib/rest/RESTError';
import UnresolvedTrack from '../src/lib/queue/UnresolvedTrack';

import type { AddressInfo } from 'node:net';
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
    /** The `updateSession` calls of the node */
    sessions: Array<[boolean, number | undefined]>;
};

/** Creates a track that only has the members which the node and the player read. */
function createStubTrack(name: string): Track {
    return { encoded: name, isStream: false, duration: { value: 1000 } } as unknown as Track;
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
    const sessions: Fixture['sessions'] = [];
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
        listenerCount: () => 1,
        reportFailure: LavaShark.prototype.reportFailure,
    } as unknown as LavaShark;

    const node = new Node(lavashark, { id: 'stub', hostname: 'localhost', port: 2333, password: 'password' });
    node.rest = {
        sessionId: null,
        updateSession: async (resuming: boolean, timeout?: number): Promise<void> => {
            sessions.push([resuming, timeout]);
        },
        updatePlayer: async (_guildId: string, options: UpdatePlayerOptions): Promise<void> => {
            updates.push(structuredClone(options));
            await respond.to(options);
        },
    } as unknown as RESTController;

    const player = new Player(lavashark, { guildId: GUILD, voiceChannelId: 'voice' });
    players.set(GUILD, player);

    // Player assigns its node asynchronously.
    await flush();

    return { node, player, events, updates, respond, search, sessions };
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

/** Search results that differ only in how long they are, in milliseconds. */
function results(...lengths: number[]): unknown {
    return {
        loadType: 'search',
        tracks: lengths.map(value => ({ encoded: String(value), author: 'someone', duration: { value }, setRequester: () => { } }))
    };
}

for (const [label, wanted, lengths, expected] of [
    ['the one nearest to its length', 200_000, [260_000, 150_000, 203_000], '203000'],
    ['the best ranked one of those of its length', 200_000, [199_000, 200_000], '199000'],
    ['only among the first five', 200_000, [260_000, 270_000, 280_000, 290_000, 300_000, 200_000], '260000'],
    ['the first one when its own length is unknown', 0, [260_000, 200_000], '260000'],
] as const) {
    test(`an unresolved track takes ${label}`, async () => {
        const { player, search } = await createFixture();
        const lavashark = (player as unknown as { lavashark: LavaShark }).lavashark;
        search.run = async () => results(...lengths);

        const track = await new UnresolvedTrack(lavashark, 'title', 'author', wanted).build();

        assert.equal(track.encoded, expected);
    });
}

for (const [label, uploadLength, expected] of [
    ['is taken before a cover of the exact length', 270_000, 'upload'],
    ['of another length is passed over', 400_000, 'cover'],
] as const) {
    test(`the artist's own upload ${label}`, async () => {
        const { player, search } = await createFixture();
        const lavashark = (player as unknown as { lavashark: LavaShark }).lavashark;
        const result = (encoded: string, author: string, value: number) => ({ encoded, author, duration: { value }, setRequester: () => { } });
        search.run = async () => ({
            loadType: 'search',
            tracks: [result('cover', 'someone', 290_000), result('upload', 'Aimer Official', uploadLength)]
        });

        const track = await new UnresolvedTrack(lavashark, 'title', 'Aimer, Guest', 290_000).build();

        assert.equal(track.encoded, expected);
    });
}

test('a track that cannot be resolved is reported with what the node said', async () => {
    const { player, events, search } = await createFixture();
    const lavashark = (player as unknown as { lavashark: LavaShark }).lavashark;
    player.queue.add(new UnresolvedTrack(lavashark, 'title', 'author', 1000, 'uri'));
    search.run = async () => ({ loadType: 'error', tracks: [], exception: { message: 'Sign in to confirm', severity: 'suspicious', cause: '' } });

    await player.play().catch(() => { });

    const exception = emitted(events, 'trackException')[0]?.args[2] as { message: string };
    assert.equal(exception.message, 'Failed to resolve track uri: Sign in to confirm');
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


/** Delivers the first message of a node's WebSocket. */
function sendReady(node: Node, sessionId: string, resumed = false): void {
    const message = (node as unknown as { message: (event: { data: string }) => void }).message.bind(node);

    message({ data: JSON.stringify({ op: 'ready', sessionId, resumed }) });
}

test('the first session is made resumable and nothing is restored', async () => {
    const { node, player, updates, sessions } = await createFixture();
    startPlaying(player, createStubTrack('current'), []);

    sendReady(node, 'first');
    await flush();

    assert.equal(node.rest.sessionId, 'first');
    assert.deepEqual(sessions, [[true, 60]]);
    assert.deepEqual(updates, []);
});

test('a resumed session is reported and keeps its players', async () => {
    const { node, player, events, updates } = await createFixture();
    startPlaying(player, createStubTrack('current'), []);

    sendReady(node, 'first');
    sendReady(node, 'first', true);
    await flush();

    assert.equal(emitted(events, 'nodeResume').length, 1);
    assert.deepEqual(updates, []);
});

test('a new session is given the playback of its players again', async () => {
    const { node, player, events, updates } = await createFixture();
    startPlaying(player, createStubTrack('current'), []);
    player.voiceState = { sessionId: 'voice-session', event: { token: 'token', endpoint: 'endpoint', guild_id: GUILD } };
    player.position = 4200;
    player.paused = true;

    sendReady(node, 'first');
    sendReady(node, 'second');
    await flush();
    sendEvent(node, { type: 'TrackStartEvent' });

    assert.deepEqual(updates, [
        { voice: { sessionId: 'voice-session', token: 'token', endpoint: 'endpoint', channelId: 'voice' } },
        { volume: 100, track: { encoded: 'current' }, position: 4200, paused: true },
    ]);
    assert.equal(player.paused, true);
    // The track was started already, so it is not announced a second time
    assert.equal(emitted(events, 'trackStart').length, 0);
});

test('a track kept while the node was unreachable starts from the beginning', async () => {
    const { node, player, events, updates, respond } = await createFixture();
    startPlaying(player, createStubTrack('old'), [createStubTrack('kept')]);
    player.position = 4200;
    sendReady(node, 'first');
    respond.to = () => { throw new TypeError('fetch failed'); };
    sendTrackEnd(node, 'finished');
    await flush();
    respond.to = () => { };
    updates.length = 0;

    sendReady(node, 'second');
    await flush();
    sendEvent(node, { type: 'TrackStartEvent' });

    assert.deepEqual(updates, [{ volume: 100, track: { encoded: 'kept' }, position: 0 }]);
    assert.equal(player.playing, true);
    assert.equal(emitted(events, 'trackStart').length, 1);
});

test('reconnecting asks for the previous session', async (context) => {
    const server = new WebSocketServer({ port: 0 });
    context.after(() => server.close());
    await once(server, 'listening');

    const lavashark = { clientId: 'client', players: new Map(), emit: () => true } as unknown as LavaShark;
    const node = new Node(lavashark, { hostname: '127.0.0.1', port: (server.address() as AddressInfo).port });

    const until = async (state: NodeState): Promise<void> => {
        while (node.state !== state) await new Promise(resolve => setTimeout(resolve, 5));
    };

    const connect = async (): Promise<string | undefined> => {
        const connection = once(server, 'connection');
        node.connect();
        const [socket, request] = await connection;
        await until(NodeState.CONNECTED);

        // The node would otherwise schedule a reconnect that outlives the test
        node.retryAttempts = Infinity;
        socket.terminate();
        await until(NodeState.DISCONNECTED);

        return request.headers['session-id'] as string | undefined;
    };

    assert.equal(await connect(), undefined);

    node.rest.sessionId = 'previous';
    node.retryAttempts = 0;

    assert.equal(await connect(), 'previous');
});

test('a connection that stops answering the heartbeat is dropped', async (context) => {
    const server = new WebSocketServer({ port: 0, autoPong: false });
    context.after(() => {
        for (const socket of server.clients) socket.terminate();
        server.close();
    });
    await once(server, 'listening');

    const lavashark = {
        clientId: 'client',
        players: new Map(),
        emit: () => true,
        bestNode: async () => { throw new Error('No connected nodes!'); }
    } as unknown as LavaShark;
    const node = new Node(lavashark, { hostname: '127.0.0.1', port: (server.address() as AddressInfo).port });
    context.mock.timers.enable({ apis: ['setInterval'] });

    const connection = once(server, 'connection');
    node.connect();
    await connection;
    while (node.state !== NodeState.CONNECTED) await flush();

    // The node would otherwise schedule a reconnect that outlives the test
    node.retryAttempts = Infinity;
    context.mock.timers.tick(15 * 1000);
    assert.equal(node.state, NodeState.CONNECTED);
    context.mock.timers.tick(15 * 1000);

    for (let i = 0; i < 100 && node.state !== NodeState.DISCONNECTED; i++) {
        await new Promise(resolve => setTimeout(resolve, 5));
    }
    assert.equal(node.state, NodeState.DISCONNECTED);
});

test('skip passes over as many tracks as asked, the playing one included', async () => {
    const { player, updates } = await createFixture();
    startPlaying(player, createStubTrack('current'), [createStubTrack('a'), createStubTrack('b')]);

    assert.equal(await player.skip(2), true);

    assert.deepEqual(player.queue.tracks.map(track => (track as Track).encoded), ['b']);
    assert.deepEqual(sent(updates), [null]);
});

test('skip rejects an amount that is not a positive integer', async () => {
    const { player, updates } = await createFixture();
    startPlaying(player, createStubTrack('current'), []);

    await assert.rejects(player.skip('2' as unknown as number), TypeError);
    await assert.rejects(player.skip(1.5), TypeError);
    await assert.rejects(player.skip(0), RangeError);
    assert.deepEqual(updates, []);
});

for (const code of [4006, 4009]) {
    test(`a voice session that ended with ${code} is replaced by leaving and joining again`, async () => {
        const { node, player } = await createFixture();
        const sent: Array<string | null> = [];
        (player as unknown as { lavashark: { sendWS: (guildId: string, payload: { d: { channel_id: string | null } }) => void } })
            .lavashark.sendWS = (_guildId, payload) => { sent.push(payload.d.channel_id); };
        player.voiceState = { sessionId: 'old', event: { token: 'old', endpoint: 'endpoint', guild_id: GUILD } };

        sendEvent(node, { type: 'WebSocketClosedEvent', code, reason: 'ended', byRemote: true });
        await flush();

        assert.deepEqual(sent, [null, 'voice']);
        assert.deepEqual(player.voiceState, {});
    });
}

for (const mode of [RepeatMode.TRACK, RepeatMode.QUEUE]) {
    test(`skip() moves past the playing track with ${RepeatMode[mode]} repeat`, async () => {
        const { node, player, updates } = await createFixture();
        startPlaying(player, createStubTrack('current'), [createStubTrack('queued')]);
        player.setRepeatMode(mode);

        await player.skip();
        sendTrackEnd(node, 'stopped');
        await flush();

        assert.deepEqual(sent(updates), [null, 'queued']);
        assert.equal(player.repeatMode, mode);
        const expected = mode === RepeatMode.QUEUE ? ['current'] : [];
        assert.deepEqual(player.queue.tracks.map(track => (track as Track).encoded), expected);
    });

    test(`stop() ends the playback with ${RepeatMode[mode]} repeat`, async () => {
        const { node, player, events, updates } = await createFixture();
        startPlaying(player, createStubTrack('current'), [createStubTrack('queued')]);
        player.setRepeatMode(mode);

        assert.equal(await player.stop(), true);
        sendTrackEnd(node, 'stopped');
        await flush();

        assert.deepEqual(sent(updates), [null]);
        assert.equal(player.current, null);
        assert.equal(player.queue.size, 0);
        assert.equal(player.repeatMode, mode);
        assert.equal(emitted(events, 'queueEnd').length, 1);
    });
}

test('a track that reaches its end time is still repeated', async () => {
    const { node, player, updates } = await createFixture();
    startPlaying(player, createStubTrack('current'), []);
    player.setRepeatMode(RepeatMode.TRACK);

    sendTrackEnd(node, 'stopped');
    await flush();

    assert.deepEqual(sent(updates), ['current']);
});

test('stop() ends a track that is still starting', async () => {
    const { node, player, events, updates, respond } = await createFixture();
    let answer: () => void = () => { };
    respond.to = () => new Promise<void>(resolve => { answer = resolve; });
    player.queue.add(createStubTrack('first'));
    player.queue.add(createStubTrack('second'));

    const playing = player.play();
    await flush();
    const stopping = player.stop();
    respond.to = () => { };
    answer();
    await playing;

    assert.equal(await stopping, true);
    sendTrackEnd(node, 'stopped');
    await flush();

    assert.deepEqual(sent(updates), ['first', null]);
    assert.equal(emitted(events, 'queueEnd').length, 1);
});

test('stop() called when a track ends keeps a repeating queue from going on', async () => {
    const { node, player, events, updates } = await createFixture();
    const client = (player as unknown as { lavashark: { emit: (name: string, ...args: unknown[]) => boolean } }).lavashark;
    const emit = client.emit;
    client.emit = (name, ...args) => {
        if (name === 'trackEnd') void player.stop();
        return emit(name, ...args);
    };
    startPlaying(player, createStubTrack('current'), [createStubTrack('queued')]);
    player.setRepeatMode(RepeatMode.QUEUE);

    sendTrackEnd(node, 'finished');
    await flush();

    assert.deepEqual(sent(updates), []);
    assert.equal(player.current, null);
    assert.equal(emitted(events, 'queueEnd').length, 1);
});

test('stop() on an idle player drops the track that was kept', async () => {
    const { player, updates } = await createFixture();
    player.current = createStubTrack('kept');

    assert.equal(await player.stop(), false);
    assert.equal(player.current, null);
    assert.deepEqual(updates, []);
});

for (const mode of [RepeatMode.OFF, RepeatMode.TRACK, RepeatMode.QUEUE]) {
    test(`prioritizePlay() keeps the interrupted track once with ${RepeatMode[mode]} repeat`, async () => {
        const { node, player, updates } = await createFixture();
        startPlaying(player, createStubTrack('current'), []);
        player.setRepeatMode(mode);
        const urgent = Object.assign(createStubTrack('urgent'), { setRequester: () => { } });

        await player.prioritizePlay(urgent, {} as never);
        sendTrackEnd(node, 'stopped');
        await flush();

        assert.deepEqual(sent(updates), [null, 'urgent']);
        assert.deepEqual(player.queue.tracks.map(track => (track as Track).encoded), ['current']);
    });
}

/** Creates a track that lasts long enough for any position of these tests. */
function createLongTrack(name: string): Track {
    return { encoded: name, isStream: false, isSeekable: true, duration: { value: 600_000 } } as unknown as Track;
}

test('a new track starts at its own position', async (context) => {
    const { node, player } = await createFixture();
    context.mock.timers.enable({ apis: ['Date'], now: 1_000_000 });
    startPlaying(player, createLongTrack('current'), [createLongTrack('queued')]);
    player.update({ position: 90_000, time: Date.now(), connected: true });

    sendTrackEnd(node, 'finished');
    await flush();

    assert.equal(player.position, 0);
    context.mock.timers.tick(2000);
    assert.equal(player.exactPosition, 2000);

    sendTrackEnd(node, 'finished');
    await flush();

    assert.equal(player.position, 0);
});

test('play() and seek() set the position before the node reports one', async (context) => {
    const { player } = await createFixture();
    context.mock.timers.enable({ apis: ['Date'], now: 1_000_000 });
    player.queue.add(createLongTrack('current'));

    await player.play({ startTime: 30_000 });
    assert.equal(player.position, 30_000);

    await player.seek(120_000);
    context.mock.timers.tick(1000);
    assert.equal(player.position, 120_000);
    assert.equal(player.exactPosition, 121_000);
});

test('the time a player is paused does not count as playback', async (context) => {
    const { player } = await createFixture();
    context.mock.timers.enable({ apis: ['Date'], now: 1_000_000 });
    player.queue.add(createLongTrack('current'));
    await player.play();

    context.mock.timers.tick(3000);
    await player.pause();
    context.mock.timers.tick(4000);
    assert.equal(player.exactPosition, 3000);

    await player.resume();
    context.mock.timers.tick(1000);
    assert.equal(player.exactPosition, 4000);
});

test('the position stands still while the node cannot be heard from', async (context) => {
    const { node, player } = await createFixture();
    context.mock.timers.enable({ apis: ['Date'], now: 1_000_000 });
    startPlaying(player, createLongTrack('current'), []);
    player.update({ position: 60_000, time: Date.now(), connected: true });
    context.mock.timers.tick(3000);

    await (node as unknown as { close: (event: object) => Promise<void> }).close({ code: 1000, reason: '', wasClean: true });
    context.mock.timers.tick(50_000);

    assert.equal(player.exactPosition, 63_000);

    // The session was resumed and the track went on all the while
    player.update({ position: 113_000, time: Date.now(), connected: true });
    context.mock.timers.tick(1000);
    assert.equal(player.exactPosition, 114_000);
});

test('the position is not moved by the clock of the node', async (context) => {
    const { player } = await createFixture();
    context.mock.timers.enable({ apis: ['Date'], now: 1_000_000 });
    startPlaying(player, createLongTrack('current'), []);

    // The node is an hour behind
    player.update({ position: 60_000, time: Date.now() - 3_600_000, connected: true });
    context.mock.timers.tick(2000);

    assert.equal(player.exactPosition, 62_000);
});

/** Delivers the voice state of the bot the way the Discord gateway does. */
function createVoiceGateway(player: Player): (channelId: string | null) => void {
    const lavashark = (player as unknown as { lavashark: LavaShark }).lavashark;
    lavashark.clientId = 'bot';

    return (channelId) => LavaShark.prototype.handleVoiceUpdate.call(lavashark, {
        op: 0,
        t: 'VOICE_STATE_UPDATE',
        d: { guild_id: GUILD, user_id: 'bot', channel_id: channelId, session_id: 'voice-session' }
    });
}

test('being removed from the voice channel is reported once', async () => {
    const { player, events } = await createFixture();
    const discord = createVoiceGateway(player);
    await player.connect();
    discord('voice');

    discord(null);
    discord(null);

    assert.deepEqual(emitted(events, 'playerVoiceLeave').map(event => event.args), [[player, 'voice']]);
    assert.equal(player.state, ConnectionState.DISCONNECTED);
    assert.deepEqual(player.voiceState, {});
});

for (const [label, leave] of [
    ['disconnect()', async (player: Player) => player.disconnect()],
    ['rejoin()', (player: Player) => player.rejoin()]
] as const) {
    test(`the leave that ${label} asks for is not reported`, async () => {
        const { player, events } = await createFixture();
        const discord = createVoiceGateway(player);
        await player.connect();
        discord('voice');

        await leave(player);
        discord(null);

        assert.equal(emitted(events, 'playerVoiceLeave').length, 0);
    });
}

test('a leave of an earlier player of the guild is not reported', async () => {
    const { player, events } = await createFixture();
    const discord = createVoiceGateway(player);
    await player.connect();

    discord(null);

    assert.equal(emitted(events, 'playerVoiceLeave').length, 0);
});

/** Makes every REST request for the voice connection fail. */
function failUpdates(respond: Fixture['respond']): void {
    respond.to = () => { throw new TypeError('fetch failed'); };
}

test('a voice update that cannot be sent is reported as an error', async () => {
    const { node, player, events, respond } = await createFixture();
    player.voiceState = { sessionId: 'voice-session', event: { token: 'token', endpoint: 'endpoint', guild_id: GUILD } };
    failUpdates(respond);

    sendEvent(node, { type: 'WebSocketClosedEvent', code: 4015, reason: 'crashed', byRemote: true });
    await flush();

    assert.equal(emitted(events, 'error').length, 1);
});

/** Records what the player asks Discord for. */
function recordGateway(player: Player): Array<{ d: { channel_id: string | null } }> {
    const sent: Array<{ d: { channel_id: string | null } }> = [];
    const lavashark = (player as unknown as { lavashark: LavaShark }).lavashark;
    lavashark.sendWS = (_guildId: string, payload: unknown) => { sent.push(payload as typeof sent[number]); };

    return sent;
}

test('a destroyed player leaves the player that replaced it alone', async () => {
    const { node, player } = await createFixture();
    const lavashark = (player as unknown as { lavashark: LavaShark }).lavashark;
    let dropped = 0;
    node.rest.destroyPlayer = async () => { dropped++; };
    const sent = recordGateway(player);
    await player.destroy();
    const successor = new Player(lavashark, { guildId: GUILD, voiceChannelId: 'voice' });
    lavashark.players.set(GUILD, successor);
    sent.length = 0;

    await player.destroy();
    player.disconnect();
    await assert.rejects(player.connect(), /destroyed/);

    assert.equal(lavashark.players.get(GUILD), successor);
    assert.equal(dropped, 1);
    assert.deepEqual(sent, []);
});

test('a player destroyed while it connects does not join', async () => {
    const { node, player } = await createFixture();
    node.rest.destroyPlayer = async () => { };
    const sent = recordGateway(player);
    player.node = null;

    const connecting = player.connect();
    await player.destroy();

    await assert.rejects(connecting, /destroyed/);
    assert.deepEqual(sent.filter(payload => payload.d.channel_id !== null), []);
});

test('a restore that failed does not silence the next track', async () => {
    const { node, player, events, respond } = await createFixture();
    startPlaying(player, createStubTrack('current'), [createStubTrack('next')]);
    failUpdates(respond);
    await assert.rejects(player.restore(), /fetch failed/);
    respond.to = () => { };

    sendTrackEnd(node, 'finished');
    await flush();
    sendEvent(node, { type: 'TrackStartEvent' });

    assert.equal(emitted(events, 'trackStart').length, 1);
});

test('a node that loses more frames has a higher penalty', async () => {
    const { node } = await createFixture();
    // A node that is not connected has no penalty to compare
    node.state = NodeState.CONNECTED;
    (node as unknown as { ws: object }).ws = {};
    const penalties = [0, 100, 500, 1000, 3000].map((deficit) => {
        node.stats = { playingPlayers: 1, cpu: { systemLoad: 0.5 }, frameStats: { deficit, nulled: 0 } } as Node['stats'];
        (node as unknown as { calcPenalties: () => void }).calcPenalties();
        return node.totalPenalties;
    });

    assert.deepEqual(penalties, [...penalties].sort((a, b) => a - b));
    assert.equal(new Set(penalties).size, penalties.length);
});

test('a live stream is timed without a length and cannot be sought', async (context) => {
    const { player, updates } = await createFixture();
    context.mock.timers.enable({ apis: ['Date'], now: 1_000_000 });
    const stream = { encoded: 'stream', isStream: true, isSeekable: false, duration: { value: 0, label: 'LIVE' } } as unknown as Track;
    player.queue.add(stream);
    await player.play();
    updates.length = 0;

    context.mock.timers.tick(5000);
    await player.seek(1000);

    assert.equal(player.exactPosition, 5000);
    assert.deepEqual(updates, []);
});

test('a player update of a node the player has left is ignored', async () => {
    const { node, player } = await createFixture();
    player.position = 30_000;
    player.node = {} as Node;

    (node as unknown as { message: (event: { data: string }) => void }).message({
        data: JSON.stringify({ op: 'playerUpdate', guildId: GUILD, state: { time: Date.now(), position: 0, connected: false } })
    });

    assert.equal(player.position, 30_000);
});

test('a skip that the node refuses keeps the queue', async () => {
    const { player, respond } = await createFixture();
    const queued = ['b', 'c', 'd'].map(createStubTrack);
    startPlaying(player, createStubTrack('a'), queued);
    failUpdates(respond);

    assert.equal(await player.skip(3), false);
    assert.deepEqual(player.queue.tracks, queued);
});

test('self mute and self deaf set before connecting are sent when it connects', async () => {
    const { player } = await createFixture();
    const sent = recordGateway(player);

    player.setSelfMute(true);
    player.setSelfDeaf(true);
    assert.deepEqual(sent, []);
    await player.connect();

    assert.deepEqual(sent.map(payload => payload.d), [{ guild_id: GUILD, channel_id: 'voice', self_mute: true, self_deaf: true }]);
});

test('seek rejects a position that is not a number', async () => {
    const { player, updates } = await createFixture();
    startPlaying(player, createLongTrack('current'), []);

    await assert.rejects(player.seek(NaN), TypeError);
    assert.deepEqual(updates, []);
});

test('a voice server update that arrives before a node is assigned is sent once one is', async () => {
    const { player, updates } = await createFixture();
    const discord = createVoiceGateway(player);
    const lavashark = (player as unknown as { lavashark: LavaShark }).lavashark;
    await player.connect();
    discord('voice');
    player.node = null;

    LavaShark.prototype.handleVoiceUpdate.call(lavashark, {
        op: 0, t: 'VOICE_SERVER_UPDATE', d: { guild_id: GUILD, token: 'token', endpoint: 'endpoint' }
    });
    await flush();

    assert.equal(updates.length, 1);
    assert.equal(updates[0].voice?.endpoint, 'endpoint');
});

test('a restored track keeps the time it ends at', async () => {
    const { player, updates } = await createFixture();
    player.queue.add(createStubTrack('current'));
    await player.play({ endTime: 5000 });
    updates.length = 0;

    await player.restore();

    assert.equal(updates[0].endTime, 5000);
});

test('skipping in a repeating queue keeps the tracks passed over', async () => {
    const { node, player } = await createFixture();
    const [a, b, c, d] = ['a', 'b', 'c', 'd'].map(createStubTrack);
    startPlaying(player, a, [b, c, d]);
    player.setRepeatMode(RepeatMode.QUEUE);

    await player.skip(3);
    sendTrackEnd(node, 'stopped');
    await flush();

    assert.equal(player.current, d);
    assert.deepEqual(player.queue.tracks, [a, b, c]);
});

test('only a refused password stops the reconnecting', async () => {
    const { node } = await createFixture();
    const raise = (message: string): void => (node as unknown as { error: (event: object) => void }).error({ message, error: new Error(message) });

    raise('connect ETIMEDOUT 10.0.0.1:4010');
    assert.notEqual(node.retryAttempts, Infinity);

    raise('Unexpected server response: 401');
    assert.equal(node.retryAttempts, Infinity);
});

test('setVoiceChannel rejects when the channel cannot be joined', async () => {
    const { player } = await createFixture();
    (player as unknown as { lavashark: { sendWS: () => void } }).lavashark.sendWS = () => { throw new Error('gateway closed'); };

    await assert.rejects(player.setVoiceChannel('other'), /gateway closed/);
});

test('a player that cannot be destroyed on its node is reported with that node', async () => {
    const { node, player, events } = await createFixture();
    node.rest.destroyPlayer = async () => { throw new TypeError('fetch failed'); };

    player.destroy();
    await flush();

    const [error] = emitted(events, 'error');
    assert.equal(error.args[0], node);
    assert.match((error.args[1] as Error).message, /"stub".*fetch failed/);
});

test('a player that cannot be moved does not keep the others on a dead node', async () => {
    const { node, player, events } = await createFixture();
    const moved: string[] = [];
    const client = (player as unknown as { lavashark: LavaShark }).lavashark;
    player.moveNode = async () => { throw new Error('stub move failure'); };
    client.players.set('second', { node, guildId: 'second', holdPosition: () => { }, moveNode: async () => { moved.push('second'); } } as unknown as Player);
    node.retryAttempts = Infinity;

    await (node as unknown as { close: (event: { code: number; reason: string; wasClean: boolean }) => Promise<void> })
        .close({ code: 1006, reason: '', wasClean: false });

    assert.deepEqual(moved, ['second']);
    assert.match((emitted(events, 'error')[0].args[1] as Error).message, /guild.*stub move failure/);
});

test('a request to a node that does not answer is given up', async (context) => {
    const server = createServer(() => { });
    context.after(() => {
        server.closeAllConnections();
        server.close();
    });
    server.listen(0);
    await once(server, 'listening');

    const lavashark = { emit: () => true } as unknown as LavaShark;
    const node = new Node(lavashark, { hostname: '127.0.0.1', port: (server.address() as AddressInfo).port });

    await assert.rejects(node.rest.stats(50), { name: 'TimeoutError' });
});

test('a JSON reply is read whatever its content type parameters are', async (context) => {
    const server = createServer((request, response) => {
        const failed = request.url?.includes('/stats');

        response.writeHead(failed ? 404 : 200, { 'content-type': 'Application/JSON; charset=utf-8' });
        response.end(JSON.stringify(failed ? { path: '/v4/stats', error: 'Not Found', message: 'no stats' } : { version: 'x' }));
    });
    context.after(() => {
        server.closeAllConnections();
        server.close();
    });
    server.listen(0);
    await once(server, 'listening');

    const lavashark = { emit: () => true } as unknown as LavaShark;
    const node = new Node(lavashark, { hostname: '127.0.0.1', port: (server.address() as AddressInfo).port });

    assert.deepEqual(await node.rest.info(), { version: 'x' });
    await assert.rejects(node.rest.stats(), /Not Found: no stats/);
});

/** Creates a client with one node at the given port that gives up retrying after a few quick attempts. */
function createOfflineClient(port: number): { lavashark: LavaShark; node: Node; errors: Error[] } {
    const lavashark = new LavaShark({
        nodes: [{ hostname: '127.0.0.1', port, retryAttemptsInterval: 10, maxRetryAttempts: 3 }],
        sendWS: () => { },
        disabledSources: ['SPOTIFY', 'APPLE_MUSIC', 'DEEZER']
    });
    const errors: Error[] = [];
    lavashark.on('error', (_node, error) => { errors.push(error); });
    lavashark.clientId = 'client';

    return { lavashark, node: lavashark.nodes[0], errors };
}

const sleep = (milliseconds: number) => new Promise(resolve => setTimeout(resolve, milliseconds));

test('disconnect() cancels the next connection attempt', async () => {
    const { node } = createOfflineClient(1);
    node.connect();
    while (node.state !== NodeState.DISCONNECTED) await flush();
    // The close handler schedules the retry after it looked for a node to move the players to
    await flush();

    node.disconnect();
    await sleep(50);

    assert.equal(node.retryAttempts, 1);
    assert.equal(node.state, NodeState.DISCONNECTED);
});

test('disconnect() while connecting is neither reported nor retried', async () => {
    const { node, errors } = createOfflineClient(1);
    node.connect();

    node.disconnect();
    await sleep(50);

    assert.equal(node.retryAttempts, 1);
    assert.deepEqual(errors, []);
});

test('shutdown() destroys the players, gives up the sessions and disconnects', async (context) => {
    const server = new WebSocketServer({ port: 0 });
    let connections = 0;
    server.on('connection', () => { connections++; });
    context.after(() => server.close());
    await once(server, 'listening');

    const { lavashark, node, errors } = createOfflineClient((server.address() as AddressInfo).port);
    const requests: string[] = [];
    lavashark.start('client');
    while (node.state !== NodeState.CONNECTED) await sleep(5);
    node.rest = {
        sessionId: 'session',
        updateSession: async (resuming: boolean) => { requests.push(`resuming ${resuming}`); },
        destroyPlayer: async (guildId: string) => { requests.push(`destroy ${guildId}`); }
    } as unknown as RESTController;
    lavashark.createPlayer({ guildId: GUILD, voiceChannelId: 'voice' });
    await flush();

    await lavashark.shutdown();
    while (node.state !== NodeState.DISCONNECTED) await sleep(5);
    await sleep(50);

    assert.deepEqual(requests, [`destroy ${GUILD}`, 'resuming false']);
    assert.equal(lavashark.players.size, 0);
    assert.equal(node.rest.sessionId, null);
    assert.equal(connections, 1);
    assert.deepEqual(errors, []);
});

for (const code of [4006, 4015]) {
    test(`a voice connection closed with ${code} after the player left is not brought back`, async () => {
        const { node, player, events, updates } = await createFixture();
        const discord = createVoiceGateway(player);
        await player.connect();
        discord('voice');
        discord(null);

        sendEvent(node, { type: 'WebSocketClosedEvent', code, reason: 'left', byRemote: true });
        await flush();

        assert.equal(player.state, ConnectionState.DISCONNECTED);
        assert.deepEqual(updates, []);
        assert.equal(emitted(events, 'error').length, 0);
    });
}
