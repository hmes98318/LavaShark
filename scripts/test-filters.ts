import assert from 'node:assert/strict';
import { test } from 'node:test';

import Filters from '../src/lib/Filters';

import type Player from '../src/lib/Player';
import type {
    ChannelMixOptions,
    DistortionOptions,
    FilterOptions,
    KaraokeOptions,
    LowPassOptions,
    RotationOptions,
    TimescaleOptions,
    TremoloOptions,
    UpdatePlayerOptions,
    VibratoOptions
} from '../src/@types';


type UpdateCall = {
    guildId: string;
    options: UpdatePlayerOptions;
};

type StubPlayer = {
    filters: Filters;
    calls: UpdateCall[];
    detachNode: () => void;
    failNextUpdate: (error: Error) => void;
};

/**
 * Creates filters that are bound to a player whose node records REST player updates.
 * The stub only implements the members that Filters reads, hence the assertion.
 */
function createFilters(): StubPlayer {
    const calls: UpdateCall[] = [];
    let failure: Error | null = null;

    const player = {
        guildId: 'guild',
        setPlaybackRate: () => { },
        node: {
            rest: {
                updatePlayer: async (guildId: string, options: UpdatePlayerOptions): Promise<void> => {
                    if (failure) {
                        const error = failure;
                        failure = null;
                        throw error;
                    }
                    calls.push({ guildId, options: structuredClone(options) });
                },
            },
        } as unknown,
    };

    return {
        filters: new Filters(player as unknown as Player),
        calls,
        detachNode: () => { player.node = null; },
        failNextUpdate: (error: Error) => { failure = error; },
    };
}

/** Registers the tests that every filter taking a plain options object has to pass. */
function testObjectFilter<T extends object>(
    key: keyof FilterOptions,
    set: (filters: Filters, options: T | null) => Filters,
    options: T
): void {
    test(`${key}: is exposed in the payload and removed with null`, () => {
        const { filters } = createFilters();

        assert.equal(set(filters, options), filters);
        assert.deepEqual(filters.payload, { [key]: options });
        assert.deepEqual(filters.active, { [key]: options });
        assert.equal(filters.enabled, true);

        set(filters, null);
        assert.deepEqual(filters.payload, {});
        assert.equal(filters.enabled, false);
    });

    test(`${key}: keeps its own copy of the options`, () => {
        const { filters } = createFilters();
        const input = { ...options };

        set(filters, input);
        Object.assign(input, { injected: 1 });

        assert.deepEqual(filters.payload, { [key]: options });
    });

    test(`${key}: rejects invalid options and keeps the previous state`, () => {
        const { filters } = createFilters();
        set(filters, options);

        assert.throws(() => set(filters, undefined as unknown as null), TypeError);
        assert.throws(() => set(filters, [] as unknown as T), TypeError);
        assert.throws(() => set(filters, 1 as unknown as T), TypeError);
        assert.deepEqual(filters.payload, { [key]: options });
    });
}


testObjectFilter<ChannelMixOptions>('channelMix', (f, o) => f.setChannelMix(o), { leftToLeft: 0.5, rightToRight: 0.5 });
testObjectFilter<DistortionOptions>('distortion', (f, o) => f.setDistortion(o), { sinOffset: 0.1, scale: 1.2 });
testObjectFilter<KaraokeOptions>('karaoke', (f, o) => f.setKaraoke(o), { level: 1, monoLevel: 1, filterBand: 220, filterWidth: 100 });
testObjectFilter<LowPassOptions>('lowPass', (f, o) => f.setLowPass(o), { smoothing: 20 });
testObjectFilter<RotationOptions>('rotation', (f, o) => f.setRotation(o), { rotationHz: 0.2 });
testObjectFilter<TimescaleOptions>('timescale', (f, o) => f.setTimescale(o), { speed: 1.2, pitch: 1, rate: 1 });
testObjectFilter<TremoloOptions>('tremolo', (f, o) => f.setTremolo(o), { frequency: 4, depth: 0.5 });
testObjectFilter<VibratoOptions>('vibrato', (f, o) => f.setVibrato(o), { frequency: 4, depth: 0.5 });


test('equalizer: is sent as band objects and removed with null', () => {
    const { filters } = createFilters();

    assert.equal(filters.setEqualizer([0.1, 0.2, 0.3]), filters);
    assert.deepEqual(filters.payload, {
        equalizer: [
            { band: 0, gain: 0.1 },
            { band: 1, gain: 0.2 },
            { band: 2, gain: 0.3 },
        ],
    });
    assert.deepEqual(filters.active, { equalizer: [0.1, 0.2, 0.3] });

    filters.setEqualizer(null);
    assert.deepEqual(filters.payload, {});
});

test('equalizer: rejects invalid input and keeps the previous state', () => {
    const { filters } = createFilters();
    filters.setEqualizer([0.1]);

    assert.throws(() => filters.setEqualizer(undefined as unknown as null), TypeError);
    assert.throws(() => filters.setEqualizer({} as unknown as number[]), TypeError);
    assert.throws(() => filters.setEqualizer(new Array(16).fill(0)), RangeError);
    assert.deepEqual(filters.active, { equalizer: [0.1] });
});

test('setters only change local state and never contact the node', () => {
    const { filters, calls } = createFilters();

    filters
        .setTimescale({ speed: 1.1 })
        .setEqualizer([0.1])
        .setPluginFilter('plugin', { enabled: true })
        .setLavaDSPXEcho({ echoLength: 0.3, decay: 0.5 });

    assert.equal(calls.length, 0);
});

test('apply sends the whole payload and does not change the state', async () => {
    const { filters, calls } = createFilters();
    filters.setEqualizer([0.1]).setTimescale({ speed: 1.2 });

    await filters.apply();
    await filters.apply();

    const expected = {
        equalizer: [{ band: 0, gain: 0.1 }],
        timescale: { speed: 1.2 },
    };
    assert.deepEqual(calls, [
        { guildId: 'guild', options: { filters: expected } },
        { guildId: 'guild', options: { filters: expected } },
    ]);
    assert.deepEqual(filters.active, { equalizer: [0.1], timescale: { speed: 1.2 } });
});

test('apply rejects when the node rejects the update', async () => {
    const { filters, failNextUpdate } = createFilters();
    failNextUpdate(new Error('stub REST failure'));

    await assert.rejects(filters.apply(), /stub REST failure/);
});

test('apply does nothing while the player has no node', async () => {
    const { filters, calls, detachNode } = createFilters();
    detachNode();

    await filters.setTimescale({ speed: 1.2 }).apply();

    assert.equal(calls.length, 0);
    assert.deepEqual(filters.active, { timescale: { speed: 1.2 } });
});

test('set replaces every filter and sends them once', async () => {
    const { filters, calls } = createFilters();
    filters.setVibrato({ depth: 0.5 }).setPluginFilter('old', { value: 1 });

    await filters.set({
        timescale: { speed: 1.5 },
        equalizer: [0.25],
        pluginFilters: { plugin: { value: 2 } },
    });

    const expected = {
        timescale: { speed: 1.5 },
        equalizer: [{ band: 0, gain: 0.25 }],
        pluginFilters: { plugin: { value: 2 } },
    };
    assert.deepEqual(filters.payload, expected);
    assert.deepEqual(calls, [{ guildId: 'guild', options: { filters: expected } }]);
});

test('set rejects unknown or invalid filters without changing anything', async () => {
    const { filters, calls } = createFilters();
    filters.setVibrato({ depth: 0.5 });

    await assert.rejects(filters.set({ timeScale: { speed: 2 } } as FilterOptions), /Unknown filter "timeScale"/);
    await assert.rejects(filters.set({ volume: 50 } as FilterOptions), /Unknown filter "volume"/);
    await assert.rejects(filters.set({ timescale: 1 } as unknown as FilterOptions), TypeError);

    assert.deepEqual(filters.active, { vibrato: { depth: 0.5 } });
    assert.equal(calls.length, 0);
});

test('clear removes every filter and sends an empty filters object', async () => {
    const { filters, calls } = createFilters();
    filters.setTimescale({ speed: 1.2 }).setPluginFilter('plugin', { value: 1 });

    await filters.clear();

    assert.deepEqual(filters.payload, {});
    assert.equal(filters.enabled, false);
    assert.deepEqual(calls, [{ guildId: 'guild', options: { filters: {} } }]);
});

test('active returns a copy that cannot change the state', () => {
    const { filters } = createFilters();
    filters.setTimescale({ speed: 1.2 }).setPluginFilter('plugin', { nested: { value: 1 } });

    const snapshot = filters.active;
    snapshot.timescale!.speed = 9;
    delete snapshot.pluginFilters;

    assert.deepEqual(filters.active, {
        timescale: { speed: 1.2 },
        pluginFilters: { plugin: { nested: { value: 1 } } },
    });
});


test('plugin filters: are added, replaced and removed by name', () => {
    const { filters } = createFilters();

    assert.equal(filters.setPluginFilter('first', { a: 1 }), filters);
    filters.setPluginFilter('second', { b: 2 });
    assert.deepEqual(filters.payload, { pluginFilters: { first: { a: 1 }, second: { b: 2 } } });

    filters.setPluginFilter('first', { a: 3 });
    assert.deepEqual(filters.payload, { pluginFilters: { first: { a: 3 }, second: { b: 2 } } });

    filters.setPluginFilter('first', null);
    assert.deepEqual(filters.payload, { pluginFilters: { second: { b: 2 } } });

    filters.setPluginFilter('second', null);
    assert.deepEqual(filters.payload, {});
    assert.equal(filters.enabled, false);
});

test('plugin filters: setPluginFilters replaces the whole map', () => {
    const { filters } = createFilters();
    filters.setPluginFilter('old', { a: 1 });

    filters.setPluginFilters({ first: { b: 2 }, second: { c: 3 } });
    assert.deepEqual(filters.payload, { pluginFilters: { first: { b: 2 }, second: { c: 3 } } });

    filters.setPluginFilters(null);
    assert.deepEqual(filters.payload, {});
});

test('plugin filters: reject invalid input and keep the previous state', () => {
    const { filters } = createFilters();
    filters.setPluginFilter('plugin', { a: 1 });

    assert.throws(() => filters.setPluginFilter('', { a: 1 }), TypeError);
    assert.throws(() => filters.setPluginFilter(1 as unknown as string, { a: 1 }), TypeError);
    assert.throws(() => filters.setPluginFilter('plugin', undefined as unknown as null), TypeError);
    assert.throws(() => filters.setPluginFilter('plugin', [] as unknown as Record<string, unknown>), TypeError);
    assert.throws(() => filters.setPluginFilters(undefined as unknown as null), TypeError);
    assert.throws(() => filters.setPluginFilters([] as unknown as Record<string, Record<string, unknown>>), TypeError);
    assert.throws(
        () => filters.setPluginFilters({ valid: { a: 1 }, invalid: 1 as unknown as Record<string, unknown> }),
        /"invalid"/
    );

    assert.deepEqual(filters.payload, { pluginFilters: { plugin: { a: 1 } } });
});

test('plugin filters: names such as __proto__ are plain data and do not pollute prototypes', () => {
    const { filters } = createFilters();

    filters.setPluginFilter('__proto__', { polluted: true });
    filters.setPluginFilter('constructor', { polluted: true });

    const { pluginFilters } = filters.payload;
    assert.ok(pluginFilters);
    assert.equal(Object.getPrototypeOf(pluginFilters), Object.prototype);
    assert.deepEqual(Object.keys(pluginFilters).sort(), ['__proto__', 'constructor']);
    assert.equal(({} as Record<string, unknown>)['polluted'], undefined);
    assert.equal(Object.prototype.hasOwnProperty.call(JSON.parse(JSON.stringify(pluginFilters)), '__proto__'), true);
});

test('LavaDSPX: sends the schema documented by LavaDSPX-Plugin', () => {
    const { filters } = createFilters();

    filters
        .setLavaDSPXNormalization({ maxAmplitude: 0.5, adaptive: true })
        .setLavaDSPXEcho({ echoLength: 0.3, decay: 0.5 })
        .setLavaDSPXHighPass({ cutoffFrequency: 80, boostFactor: 1.0 })
        .setLavaDSPXLowPass({ cutoffFrequency: 16000, boostFactor: 1.0 });

    assert.deepEqual(filters.payload, {
        pluginFilters: {
            normalization: { maxAmplitude: 0.5, adaptive: true },
            echo: { echoLength: 0.3, decay: 0.5 },
            'high-pass': { cutoffFrequency: 80, boostFactor: 1.0 },
            'low-pass': { cutoffFrequency: 16000, boostFactor: 1.0 },
        },
    });
});

test('LavaDSPX: filters are removed with null and keep other plugins untouched', () => {
    const { filters } = createFilters();
    filters
        .setPluginFilter('other', { value: 1 })
        .setLavaDSPXEcho({ echoLength: 0.3, decay: 0.5 })
        .setLavaDSPXHighPass({ cutoffFrequency: 80 })
        .setLavaDSPXLowPass({ cutoffFrequency: 8000 })
        .setLavaDSPXNormalization({ maxAmplitude: 0.5 });

    filters
        .setLavaDSPXEcho(null)
        .setLavaDSPXHighPass(null)
        .setLavaDSPXLowPass(null)
        .setLavaDSPXNormalization(null);

    assert.deepEqual(filters.payload, { pluginFilters: { other: { value: 1 } } });
});

test('LavaDSPX: does not keep the legacy aliases', () => {
    const { filters } = createFilters();
    const legacy = filters as unknown as Record<string, unknown>;

    for (const name of ['setNormalization', 'setEcho', 'setHighPass', 'setLavaDSPXFilters', 'setVolume']) {
        assert.equal(legacy[name], undefined, `${name} should not exist`);
    }
});
