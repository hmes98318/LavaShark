/**
 * The schema of the filters that are provided by LavaDSPX-Plugin.
 * A filter is only enabled by Lavalink when its required fields are greater than 0,
 * otherwise the plugin ignores it silently.
 * @see https://github.com/Devoxin/LavaDSPX-Plugin
 */

/** Options of the `high-pass` and `low-pass` filters. */
export type LavaDSPXPassOptions = {
    /** The cutoff frequency, in Hz. An integer greater than 0 */
    cutoffFrequency: number;

    /** The volume multiplier of the output, greater than 0. 1.0 means no volume change */
    boostFactor?: number;
};

/** Options of the `normalization` filter. */
export type LavaDSPXNormalizationOptions = {
    /** The amplitude that peaks are attenuated to, in the range (0.0, 1.0] */
    maxAmplitude: number;

    /** Whether peak amplitudes persist */
    adaptive?: boolean;
};

/** Options of the `echo` filter. */
export type LavaDSPXEchoOptions = {
    /** The length of the echo, in seconds. Greater than 0 */
    echoLength: number;

    /** The decay of the echo, in the range (0.0, 1.0]. 1.0 means no decay */
    decay: number;
};

/** The filters that are exposed by LavaDSPX-Plugin, keyed by the names that the plugin registers. */
export type LavaDSPXFiltersOptions = {
    'low-pass'?: LavaDSPXPassOptions;
    'high-pass'?: LavaDSPXPassOptions;
    normalization?: LavaDSPXNormalizationOptions;
    echo?: LavaDSPXEchoOptions;
};
