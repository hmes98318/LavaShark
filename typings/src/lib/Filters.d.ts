import type Player from './Player';
import type { ChannelMixOptions, DistortionOptions, FilterOptions, FilterPayload, KaraokeOptions, LavaDSPXEchoOptions, LavaDSPXNormalizationOptions, LavaDSPXPassOptions, LowPassOptions, PluginFilterOptions, PluginFiltersOptions, RotationOptions, TimescaleOptions, TremoloOptions, VibratoOptions } from '../@types';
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
    private readonly player;
    private options;
    private pluginFilters;
    /**
     * Creates an instance of filters
     * @param player
     */
    constructor(player: Player);
    /** Checks if some filter is enabled */
    get enabled(): boolean;
    /** Gets a deep copy of the active filters */
    get active(): FilterOptions;
    /** Gets the filters object that is sent to Lavalink */
    get payload(): FilterPayload;
    /**
     * Sets ChannelMix filter
     * @param options - The channel mix options
     * @param options.leftToLeft - The left to left mix
     * @param options.leftToRight - The left to right mix
     * @param options.rightToLeft - The right to left mix
     * @param options.rightToRight - The right to right mix
     * @returns The filters instance, for chaining calls
     */
    setChannelMix(options: ChannelMixOptions | null): this;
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
    setDistortion(options: DistortionOptions | null): this;
    /**
     * Sets Equalizer filter
     * @param options - The equalizer band array
     * @returns The filters instance, for chaining calls
     */
    setEqualizer(options: number[] | null): this;
    /**
     * Sets Karaoke filter
     * @param options - The karaoke options
     * @param options.level - The level
     * @param options.monoLevel - The mono level
     * @param options.filterBand - The band to filter
     * @param options.filterWidth - The filter width
     * @returns The filters instance, for chaining calls
     */
    setKaraoke(options: KaraokeOptions | null): this;
    /**
     * Sets LowPass filter
     * @param options - The lowpass options
     * @param options.smoothing - The lowpass smoothing
     * @returns The filters instance, for chaining calls
     */
    setLowPass(options: LowPassOptions | null): this;
    /**
     * Sets Rotation filter
     * @param options - The rotation options
     * @param options.rotationHz - The rotation speed, in Hertz
     * @returns The filters instance, for chaining calls
     */
    setRotation(options: RotationOptions | null): this;
    /**
     * Sets Timescale filter
     * @param options - The timescale options
     * @param options.speed - The speed
     * @param options.rate - The rate
     * @param options.pitch - The pitch
     * @returns The filters instance, for chaining calls
     */
    setTimescale(options: TimescaleOptions | null): this;
    /**
     * Sets Tremolo filter
     * @param options - The tremolo options
     * @param options.frequency - The frequency 0 < f ≤ 14
     * @param options.depth - The depth 0 < d ≤ 1
     * @returns The filters instance, for chaining calls
     */
    setTremolo(options: TremoloOptions | null): this;
    /**
     * Sets Vibrato filter
     * @param options - The vibrato options
     * @param options.frequency - The frequency 0 < f ≤ 14
     * @param options.depth - The depth 0 < d ≤ 1
     * @returns The filters instance, for chaining calls
     */
    setVibrato(options: VibratoOptions | null): this;
    /**
     * Sets a filter that is provided by a Lavalink plugin.
     * The schema of the options is defined by the plugin, and the node ignores names that no installed plugin registers.
     * @param name - The name that the plugin registers the filter with
     * @param options - The options of the filter, or `null` to remove the filter
     * @returns The filters instance, for chaining calls
     * @throws {TypeError} If the name is empty or the options are not an object
     */
    setPluginFilter(name: string, options: PluginFilterOptions | null): this;
    /**
     * Replaces all filters that are provided by Lavalink plugins
     * @param options - The options of every plugin filter, keyed by name, or `null` to remove all of them
     * @returns The filters instance, for chaining calls
     * @throws {TypeError} If the options or one of the filters are not an object. The previous filters are kept
     */
    setPluginFilters(options: PluginFiltersOptions | null): this;
    /**
     * Sets the normalization filter of LavaDSPX-Plugin
     * @param options - The normalization options, or `null` to remove the filter
     * @param options.maxAmplitude - The amplitude that peaks are attenuated to
     * @param options.adaptive - Whether peak amplitudes persist
     * @returns The filters instance, for chaining calls
     */
    setLavaDSPXNormalization(options: LavaDSPXNormalizationOptions | null): this;
    /**
     * Sets the echo filter of LavaDSPX-Plugin
     * @param options - The echo options, or `null` to remove the filter
     * @param options.echoLength - The length of the echo, in seconds
     * @param options.decay - The decay of the echo
     * @returns The filters instance, for chaining calls
     */
    setLavaDSPXEcho(options: LavaDSPXEchoOptions | null): this;
    /**
     * Sets the high-pass filter of LavaDSPX-Plugin
     * @param options - The high-pass options, or `null` to remove the filter
     * @param options.cutoffFrequency - The cutoff frequency, in Hz
     * @param options.boostFactor - The volume multiplier of the output
     * @returns The filters instance, for chaining calls
     */
    setLavaDSPXHighPass(options: LavaDSPXPassOptions | null): this;
    /**
     * Sets the low-pass filter of LavaDSPX-Plugin.
     * It is a different filter than the built-in {@link Filters.setLowPass}.
     * @param options - The low-pass options, or `null` to remove the filter
     * @param options.cutoffFrequency - The cutoff frequency, in Hz
     * @param options.boostFactor - The volume multiplier of the output
     * @returns The filters instance, for chaining calls
     */
    setLavaDSPXLowPass(options: LavaDSPXPassOptions | null): this;
    /** How fast these filters play through a track: `1` without a timescale filter */
    get playbackRate(): number;
    /**
     * Replaces all filters and sends them to the node
     * @param filters - The filters to set
     * @throws {TypeError} If a filter is unknown or invalid. Nothing is changed or sent
     */
    set(filters: FilterOptions): Promise<void>;
    /** Clears all active filters and sends the change to the node */
    clear(): Promise<void>;
    /**
     * Sends the filters to the node. The node replaces all previously applied filters with them.
     * Does nothing while the player has no node.
     * @throws {Error} If the node rejects the update
     */
    apply(): Promise<void>;
    private setObjectFilter;
    private static checkPluginFilterName;
    private static copyPluginFilter;
}
