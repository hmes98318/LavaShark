export type ChannelMixOptions = {
    leftToLeft?: number;
    leftToRight?: number;
    rightToLeft?: number;
    rightToRight?: number;
}

export type DistortionOptions = {
    sinOffset?: number;
    sinScale?: number;
    tanOffset?: number;
    tanScale?: number;
    cosOffset?: number;
    cosScale?: number;
    offset?: number;
    scale?: number;
}

export type KaraokeOptions = {
    level?: number;
    monoLevel?: number;
    filterBand?: number;
    filterWidth?: number;
}

export type LowPassOptions = {
    smoothing?: number;
}

export type RotationOptions = {
    rotationHz?: number;
}

export type TimescaleOptions = {
    speed?: number;
    pitch?: number;
    rate?: number;
}

export type TremoloOptions = {
    frequency?: number;
    depth?: number;
}

export type VibratoOptions = {
    frequency?: number;
    depth?: number;
}

/** The configuration of a single filter that is provided by a Lavalink plugin. Its schema is defined by the plugin. */
export type PluginFilterOptions = Record<string, unknown>;

/** The filters that are provided by Lavalink plugins, keyed by the name that each plugin registers. */
export type PluginFiltersOptions = Record<string, PluginFilterOptions>;

export type FilterOptions = {
    channelMix?: ChannelMixOptions;
    distortion?: DistortionOptions;

    /**
     * 15 bands [0-14]
     * 25 Hz, 40 Hz, 63 Hz, 100 Hz, 160 Hz, 250 Hz, 400 Hz, 630 Hz, 1 kHz, 1.6 kHz, 2.5 kHz, 4 kHz, 6.3 kHz, 10 kHz, 16 kHz
     */
    equalizer?: number[];

    karaoke?: KaraokeOptions;
    lowPass?: LowPassOptions;
    pluginFilters?: PluginFiltersOptions;
    rotation?: RotationOptions;
    timescale?: TimescaleOptions;
    tremolo?: TremoloOptions;
    vibrato?: VibratoOptions;
};

export type EqualizerBand = {
    band: number;
    gain: number;
};

/** The filters object that is sent to Lavalink in a player update. */
export type FilterPayload = Omit<FilterOptions, 'equalizer'> & {
    equalizer?: EqualizerBand[];
};
