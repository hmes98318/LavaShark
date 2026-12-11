import assert from 'node:assert/strict';
import { test } from 'node:test';

import Player from '../src/lib/Player';
import { NodeState } from '../src/lib/Node';

import type LavaShark from '../src/lib/LavaShark';
import type Node from '../src/lib/Node';
import type Track from '../src/lib/queue/Track';
import type { UpdatePlayerOptions } from '../src/@types';


type UpdateCall = {
    guildId: string;
    options: UpdatePlayerOptions;
};

type StubNode = {
    node: Node;
    calls: UpdateCall[];
    failNextUpdate: () => void;
    onDestroyPlayer: (listener: () => void) => void;
    failDestroyPlayer: () => void;
};

/**
 * Creates a node that records REST player updates.
 * The stub only implements the members that Player reads, hence the assertion.
 */
function createStubNode(identifier: string): StubNode {
    const calls: UpdateCall[] = [];
    let shouldFail = false;
    let shouldFailDestroy = false;
    let destroyListener: () => void = () => { };

    const node = {
        identifier,
        state: NodeState.CONNECTED,
        rest: {
            updatePlayer: async (guildId: string, options: UpdatePlayerOptions): Promise<void> => {
                if (shouldFail) {
                    shouldFail = false;
                    throw new Error('stub REST failure');
                }
                calls.push({ guildId, options: structuredClone(options) });
            },
            destroyPlayer: async (): Promise<void> => {
                destroyListener();
                if (shouldFailDestroy) throw new Error('stub node is unreachable');
            },
        },
    } as unknown as Node;

    return {
        node,
        calls,
        failNextUpdate: () => { shouldFail = true; },
        onDestroyPlayer: (listener: () => void) => { destroyListener = listener; },
        failDestroyPlayer: () => { shouldFailDestroy = true; },
    };
}

/** Creates a player that is attached to the given node. */
async function createPlayer(stub: StubNode): Promise<Player> {
    const lavashark = {
        emit: () => true,
        bestNode: async () => stub.node,
        sendWS: () => { },
    } as unknown as LavaShark;

    const player = new Player(lavashark, { guildId: 'guild', voiceChannelId: 'voice' });

    // Player assigns its node asynchronously.
    await new Promise(resolve => setImmediate(resolve));

    return player;
}

function createStubTrack(): Track {
    return { encoded: 'encoded-track', isStream: false } as unknown as Track;
}


test('volume defaults to 100', async () => {
    const player = await createPlayer(createStubNode('a'));

    assert.equal(player.volume, 100);
});

test('setVolume sends the volume and stores it', async () => {
    const stub = createStubNode('a');
    const player = await createPlayer(stub);

    await player.setVolume(50);

    assert.equal(player.volume, 50);
    assert.deepEqual(stub.calls, [{ guildId: 'guild', options: { volume: 50 } }]);
});

test('setVolume rejects invalid volumes without sending anything', async () => {
    const stub = createStubNode('a');
    const player = await createPlayer(stub);

    await assert.rejects(player.setVolume(50.5), TypeError);
    await assert.rejects(player.setVolume(Number.NaN), TypeError);
    await assert.rejects(player.setVolume('50' as unknown as number), TypeError);
    await assert.rejects(player.setVolume(-1), RangeError);
    await assert.rejects(player.setVolume(501), RangeError);

    assert.equal(player.volume, 100);
    assert.equal(stub.calls.length, 0);
});

test('setVolume keeps the previous volume when the node rejects the update', async () => {
    const stub = createStubNode('a');
    const player = await createPlayer(stub);

    await player.setVolume(40);
    stub.failNextUpdate();

    await assert.rejects(player.setVolume(80), /stub REST failure/);
    assert.equal(player.volume, 40);
});

test('setVolume requires a node', async () => {
    const player = await createPlayer(createStubNode('a'));
    player.node = null;

    await assert.rejects(player.setVolume(50), /does not have a node/);
});

test('moveNode restores the volume on an idle player', async () => {
    const from = createStubNode('from');
    const to = createStubNode('to');
    const player = await createPlayer(from);

    await player.setVolume(30);
    player.moving = false;
    await player.moveNode(to.node);

    assert.equal(player.node, to.node);
    assert.equal(player.moving, false);
    assert.deepEqual(to.calls, [{ guildId: 'guild', options: { volume: 30 } }]);
});

test('moveNode restores the volume together with the playing track', async () => {
    const from = createStubNode('from');
    const to = createStubNode('to');
    const player = await createPlayer(from);

    await player.setVolume(30);
    player.playing = true;
    player.current = createStubTrack();
    player.position = 1234;

    await player.moveNode(to.node);

    assert.equal(player.moving, true);
    assert.deepEqual(to.calls, [{
        guildId: 'guild',
        options: {
            volume: 30,
            track: { encoded: 'encoded-track' },
            position: 1234,
        },
    }]);
});

test('moveNode restores the filters in the same update, and applying them again does not change them', async () => {
    const from = createStubNode('from');
    const to = createStubNode('to');
    const player = await createPlayer(from);

    await player.filters.setEqualizer([0.1]).setLavaDSPXEcho({ echoLength: 0.3, decay: 0.5 }).apply();
    await player.moveNode(to.node);
    await player.filters.apply();

    const expected = {
        equalizer: [{ band: 0, gain: 0.1 }],
        pluginFilters: { echo: { echoLength: 0.3, decay: 0.5 } },
    };
    assert.deepEqual(to.calls, [
        { guildId: 'guild', options: { volume: 100, filters: expected } },
        { guildId: 'guild', options: { filters: expected } },
    ]);
});

test('moveNode does not send filters when none are enabled', async () => {
    const from = createStubNode('from');
    const to = createStubNode('to');
    const player = await createPlayer(from);

    await player.moveNode(to.node);

    assert.deepEqual(to.calls, [{ guildId: 'guild', options: { volume: 100 } }]);
});

test('moveNode assigns the new node before the old node destroys the player', async () => {
    const from = createStubNode('from');
    const to = createStubNode('to');
    const player = await createPlayer(from);

    // Node ignores the events of players that are not assigned to it, so the track end that the old node
    // reports for the destroyed player must not reach the player.
    let nodeDuringDestroy: Node | null = null;
    from.onDestroyPlayer(() => { nodeDuringDestroy = player.node; });

    await player.moveNode(to.node);

    assert.equal(nodeDuringDestroy, to.node);
});

test('moveNode still moves the player when the old node is unreachable', async () => {
    const from = createStubNode('from');
    const to = createStubNode('to');
    const player = await createPlayer(from);

    await player.setVolume(30);
    from.failDestroyPlayer();
    await player.moveNode(to.node);

    assert.equal(player.node, to.node);
    assert.deepEqual(to.calls, [{ guildId: 'guild', options: { volume: 30 } }]);
});
