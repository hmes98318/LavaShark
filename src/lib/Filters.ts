import type Player from './Player';

import type {
    ChannelMixOptions,
    DistortionOptions,
    FilterOptions,
    FilterPayload,
    KaraokeOptions,
    LavaDSPXEchoOptions,
    LavaDSPXNormalizationOptions,
    LavaDSPXPassOptions,
    LowPassOptions,
    PluginFilterOptions,
    PluginFiltersOptions,
    RotationOptions,
    TimescaleOptions,
    TremoloOptions,
    VibratoOptions
} from '../@types';


/** The filters of Lavalink itself that are configured with a plain options object. */
const OBJECT_FILTER_KEYS = [
    'channelMix',
    'distortion',
    'karaoke',
    'lowPass',
    'rotation',
    'timescale',
    'tremolo',
    'vibrato'
] as const;

const MAX_EQUALIZER_BANDS = 15;

type ObjectFilterKey = typeof OBJECT_FILTER_KEYS[number];

/** The filters of Lavalink itself. Plugin filters are open-ended, so they are stored separately. */
type BuiltInFilterOptions = Omit<FilterOptions, 'pluginFilters'>;


/**
 * Manages the audio filters of a player.
 *
 * Lavalink replaces all previously applied filters with every update, so this class keeps the complete filter state.
 * The `set*` methods that configure a single filter only change that local state and can be chained.
 * Call {@link Filters.apply} to send the state to the node. {@link Filters.set} and {@link Filters.clear} replace the
 * whole state and send it immediately.
 *
 * @example
 * ```ts
 * await player.filters
 *     .setTimescale({ speed: 1.2 })
 *     .setLavaDSPXEcho({ echoLength: 0.3, decay: 0.5 })
 *     .apply();
 * ```
 */
export default class Filters {
    private readonly player: Player;

    private options: BuiltInFilterOptions;
    private pluginFilters: Map<string, PluginFilterOptions>;

    /**
     * Creates an instance of filters
     * @param player
     */
    constructor(player: Player) {
        this.player = player;
        this.options = {};
        this.pluginFilters = new Map();
    }

    /** Checks if some filter is enabled */
    get enabled(): boolean {
        return Object.keys(this.options).length > 0 || this.pluginFilters.size > 0;
    }

    /** Gets a deep copy of the active filters */
    get active(): FilterOptions {
        const options: FilterOptions = { ...this.options };

        if (this.pluginFilters.size > 0) {
            // Object.fromEntries defines plain properties, so plugin names such as __proto__ cannot touch prototypes.
            options.pluginFilters = Object.fromEntries(this.pluginFilters);
        }

        return structuredClone(options);
    }

    /** Gets the filters object that is sent to Lavalink */
    get payload(): FilterPayload {
        const { equalizer, ...filters } = this.active;

        if (!equalizer) return filters;

        return { ...filters, equalizer: equalizer.map((gain, band) => ({ band, gain })) };
    }

    /**
     * Sets ChannelMix filter
     * @param options - The channel mix options
     * @param options.leftToLeft - The left to left mix
     * @param options.leftToRight - The left to right mix
     * @param options.rightToLeft - The right to left mix
     * @param options.rightToRight - The right to right mix
     * @returns The filters instance, for chaining calls
     */
    public setChannelMix(options: ChannelMixOptions | null): this {
        return this.setObjectFilter('channelMix', options);
    }

    /**
     * Sets Distortion filter
     * @param options - The distortion options
     * @param options.sinOffset - The sin offset
     * @param options.sinScale - The sin scale
     * @param options.cosOffset - The cos offset
     * @param options.cosScale - The cos scale
     * @param options.tanOffset - The tan offset
     * @param options.tanScale - The tan scale
     * @param options.offset - The offset
     * @param options.scale - The scale
     * @returns The filters instance, for chaining calls
     */
    public setDistortion(options: DistortionOptions | null): this {
        return this.setObjectFilter('distortion', options);
    }

    /**
     * Sets Equalizer filter
     * @param options - The equalizer band array
     * @returns The filters instance, for chaining calls
     */
    public setEqualizer(options: number[] | null): this {
        if (options === undefined) throw new TypeError('Equalizer must not be empty!');

        if (options === null) {
            delete this.options.equalizer;
            return this;
        }

        if (!Array.isArray(options)) throw new TypeError('Equalizer must be an Array.');
        if (options.length > MAX_EQUALIZER_BANDS) {
            throw new RangeError(`Equalizer Array size must be less or equal than ${MAX_EQUALIZER_BANDS}`);
        }

        this.options.equalizer = [...options];

        return this;
    }

    /**
     * Sets Karaoke filter
     * @param options - The karaoke options
     * @param options.level - The level
     * @param options.monoLevel - The mono level
     * @param options.filterBand - The band to filter
     * @param options.filterWidth - The filter width
     * @returns The filters instance, for chaining calls
     */
    public setKaraoke(options: KaraokeOptions | null): this {
        return this.setObjectFilter('karaoke', options);
    }

    /**
     * Sets LowPass filter
     * @param options - The lowpass options
     * @param options.smoothing - The lowpass smoothing
     * @returns The filters instance, for chaining calls
     */
    public setLowPass(options: LowPassOptions | null): this {
        return this.setObjectFilter('lowPass', options);
    }

    /**
     * Sets Rotation filter
     * @param options - The rotation options
     * @param options.rotationHz - The rotation speed, in Hertz
     * @returns The filters instance, for chaining calls
     */
    public setRotation(options: RotationOptions | null): this {
        return this.setObjectFilter('rotation', options);
    }

    /**
     * Sets Timescale filter
     * @param options - The timescale options
     * @param options.speed - The speed
     * @param options.rate - The rate
     * @param options.pitch - The pitch
     * @returns The filters instance, for chaining calls
     */
    public setTimescale(options: TimescaleOptions | null): this {
        return this.setObjectFilter('timescale', options);
    }

    /**
     * Sets Tremolo filter
     * @param options - The tremolo options
     * @param options.frequency - The frequency 0 < f ≤ 14
     * @param options.depth - The depth 0 < d ≤ 1
     * @returns The filters instance, for chaining calls
     */
    public setTremolo(options: TremoloOptions | null): this {
        return this.setObjectFilter('tremolo', options);
    }

    /**
     * Sets Vibrato filter
     * @param options - The vibrato options
     * @param options.frequency - The frequency 0 < f ≤ 14
     * @param options.depth - The depth 0 < d ≤ 1
     * @returns The filters instance, for chaining calls
     */
    public setVibrato(options: VibratoOptions | null): this {
        return this.setObjectFilter('vibrato', options);
    }

    /**
     * Sets a filter that is provided by a Lavalink plugin.
     * The schema of the options is defined by the plugin, and the node ignores names that no installed plugin registers.
     * @param name - The name that the plugin registers the filter with
     * @param options - The options of the filter, or `null` to remove the filter
     * @returns The filters instance, for chaining calls
     * @throws {TypeError} If the name is empty or the options are not an object
     */
    public setPluginFilter(name: string, options: PluginFilterOptions | null): this {
        Filters.checkPluginFilterName(name);

        if (options === undefined) throw new TypeError(`Plugin filter "${name}" options must not be empty!`);

        if (options === null) {
            this.pluginFilters.delete(name);
        }
        else {
            this.pluginFilters.set(name, Filters.copyPluginFilter(name, options));
        }

        return this;
    }

    /**
     * Replaces all filters that are provided by Lavalink plugins
     * @param options - The options of every plugin filter, keyed by name, or `null` to remove all of them
     * @returns The filters instance, for chaining calls
     * @throws {TypeError} If the options or one of the filters are not an object. The previous filters are kept
     */
    public setPluginFilters(options: PluginFiltersOptions | null): this {
        if (options === undefined) throw new TypeError('PluginFiltersOptions must not be empty!');

        const pluginFilters = new Map<string, PluginFilterOptions>();

        if (options !== null) {
            if (typeof options !== 'object' || Array.isArray(options)) {
                throw new TypeError('PluginFiltersOptions must be an object.');
            }

            for (const [name, filterOptions] of Object.entries(options)) {
                pluginFilters.set(name, Filters.copyPluginFilter(name, filterOptions));
            }
        }

        this.pluginFilters = pluginFilters;

        return this;
    }

    /**
     * Sets the normalization filter of LavaDSPX-Plugin
     * @param options - The normalization options, or `null` to remove the filter
     * @param options.maxAmplitude - The amplitude that peaks are attenuated to
     * @param options.adaptive - Whether peak amplitudes persist
     * @returns The filters instance, for chaining calls
     */
    public setLavaDSPXNormalization(options: LavaDSPXNormalizationOptions | null): this {
        return this.setPluginFilter('normalization', options);
    }

    /**
     * Sets the echo filter of LavaDSPX-Plugin
     * @param options - The echo options, or `null` to remove the filter
     * @param options.echoLength - The length of the echo, in seconds
     * @param options.decay - The decay of the echo
     * @returns The filters instance, for chaining calls
     */
    public setLavaDSPXEcho(options: LavaDSPXEchoOptions | null): this {
        return this.setPluginFilter('echo', options);
    }

    /**
     * Sets the high-pass filter of LavaDSPX-Plugin
     * @param options - The high-pass options, or `null` to remove the filter
     * @param options.cutoffFrequency - The cutoff frequency, in Hz
     * @param options.boostFactor - The volume multiplier of the output
     * @returns The filters instance, for chaining calls
     */
    public setLavaDSPXHighPass(options: LavaDSPXPassOptions | null): this {
        return this.setPluginFilter('high-pass', options);
    }

    /**
     * Sets the low-pass filter of LavaDSPX-Plugin.
     * It is a different filter than the built-in {@link Filters.setLowPass}.
     * @param options - The low-pass options, or `null` to remove the filter
     * @param options.cutoffFrequency - The cutoff frequency, in Hz
     * @param options.boostFactor - The volume multiplier of the output
     * @returns The filters instance, for chaining calls
     */
    public setLavaDSPXLowPass(options: LavaDSPXPassOptions | null): this {
        return this.setPluginFilter('low-pass', options);
    }

    /** How fast these filters play through a track: `1` without a timescale filter */
    get playbackRate(): number {
        const { speed = 1, rate = 1 } = this.options.timescale ?? {};

        return speed * rate;
    }

    /**
     * Replaces all filters and sends them to the node
     * @param filters - The filters to set
     * @throws {TypeError} If a filter is unknown or invalid. Nothing is changed or sent
     */
    public async set(filters: FilterOptions): Promise<void> {
        if (typeof filters !== 'object' || filters === null || Array.isArray(filters)) {
            throw new TypeError('FilterOptions must be an object.');
        }

        const supported: readonly string[] = [...OBJECT_FILTER_KEYS, 'equalizer', 'pluginFilters'];

        for (const name of Object.keys(filters)) {
            if (!supported.includes(name)) {
                throw new TypeError(`Unknown filter "${name}". Supported filters: ${supported.join(', ')}.`);
            }
        }

        // The new state is built on a separate instance, so invalid input leaves the current state untouched.
        const next = new Filters(this.player);

        for (const key of OBJECT_FILTER_KEYS) {
            const options = filters[key];
            if (options !== undefined) next.setObjectFilter(key, options);
        }

        if (filters.equalizer !== undefined) next.setEqualizer(filters.equalizer);
        if (filters.pluginFilters !== undefined) next.setPluginFilters(filters.pluginFilters);

        this.options = next.options;
        this.pluginFilters = next.pluginFilters;

        await this.apply();
    }

    /** Clears all active filters and sends the change to the node */
    public async clear(): Promise<void> {
        this.options = {};
        this.pluginFilters = new Map();

        await this.apply();
    }

    /**
     * Sends the filters to the node. The node replaces all previously applied filters with them.
     * Does nothing while the player has no node.
     * @throws {Error} If the node rejects the update
     */
    public async apply(): Promise<void> {
        const node = this.player.node;

        if (!node) return;

        const filters = this.payload;
        const playbackRate = this.playbackRate;

        await node.rest.updatePlayer(this.player.guildId, { filters });
        this.player.setPlaybackRate(playbackRate);
    }

    private setObjectFilter<K extends ObjectFilterKey>(key: K, options: NonNullable<BuiltInFilterOptions[K]> | null): this {
        if (options === undefined) throw new TypeError(`Filter "${key}" options must not be empty!`);

        if (options === null) {
            delete this.options[key];
            return this;
        }

        if (typeof options !== 'object' || Array.isArray(options)) {
            throw new TypeError(`Filter "${key}" options must be an object.`);
        }

        this.options[key] = { ...options };

        return this;
    }

    private static checkPluginFilterName(name: unknown): void {
        if (typeof name !== 'string' || name === '') {
            throw new TypeError('Plugin filter name must be a non-empty string.');
        }
    }

    private static copyPluginFilter(name: string, options: unknown): PluginFilterOptions {
        Filters.checkPluginFilterName(name);

        if (typeof options !== 'object' || options === null || Array.isArray(options)) {
            throw new TypeError(`Plugin filter "${name}" options must be an object.`);
        }

        return { ...options };
    }
}
