# @types/Filter

## Table of contents

### Type Aliases

- [ChannelMixOptions](Filter.types.md#channelmixoptions)
- [DistortionOptions](Filter.types.md#distortionoptions)
- [EqualizerBand](Filter.types.md#equalizerband)
- [FilterOptions](Filter.types.md#filteroptions)
- [FilterPayload](Filter.types.md#filterpayload)
- [KaraokeOptions](Filter.types.md#karaokeoptions)
- [LowPassOptions](Filter.types.md#lowpassoptions)
- [PluginFilterOptions](Filter.types.md#pluginfilteroptions)
- [PluginFiltersOptions](Filter.types.md#pluginfiltersoptions)
- [RotationOptions](Filter.types.md#rotationoptions)
- [TimescaleOptions](Filter.types.md#timescaleoptions)
- [TremoloOptions](Filter.types.md#tremolooptions)
- [VibratoOptions](Filter.types.md#vibratooptions)

## Type Aliases

### ChannelMixOptions

Ƭ **ChannelMixOptions**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `leftToLeft?` | `number` |
| `leftToRight?` | `number` |
| `rightToLeft?` | `number` |
| `rightToRight?` | `number` |

#### Defined in

[@types/Filter.types.ts:1](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Filter.types.ts#L1)

___

### DistortionOptions

Ƭ **DistortionOptions**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `cosOffset?` | `number` |
| `cosScale?` | `number` |
| `offset?` | `number` |
| `scale?` | `number` |
| `sinOffset?` | `number` |
| `sinScale?` | `number` |
| `tanOffset?` | `number` |
| `tanScale?` | `number` |

#### Defined in

[@types/Filter.types.ts:8](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Filter.types.ts#L8)

___

### EqualizerBand

Ƭ **EqualizerBand**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `band` | `number` |
| `gain` | `number` |

#### Defined in

[@types/Filter.types.ts:75](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Filter.types.ts#L75)

___

### FilterOptions

Ƭ **FilterOptions**: `Object`

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `channelMix?` | [`ChannelMixOptions`](Filter.types.md#channelmixoptions) | - |
| `distortion?` | [`DistortionOptions`](Filter.types.md#distortionoptions) | - |
| `equalizer?` | `number`[] | 15 bands [0-14] 25 Hz, 40 Hz, 63 Hz, 100 Hz, 160 Hz, 250 Hz, 400 Hz, 630 Hz, 1 kHz, 1.6 kHz, 2.5 kHz, 4 kHz, 6.3 kHz, 10 kHz, 16 kHz |
| `karaoke?` | [`KaraokeOptions`](Filter.types.md#karaokeoptions) | - |
| `lowPass?` | [`LowPassOptions`](Filter.types.md#lowpassoptions) | - |
| `pluginFilters?` | [`PluginFiltersOptions`](Filter.types.md#pluginfiltersoptions) | - |
| `rotation?` | [`RotationOptions`](Filter.types.md#rotationoptions) | - |
| `timescale?` | [`TimescaleOptions`](Filter.types.md#timescaleoptions) | - |
| `tremolo?` | [`TremoloOptions`](Filter.types.md#tremolooptions) | - |
| `vibrato?` | [`VibratoOptions`](Filter.types.md#vibratooptions) | - |

#### Defined in

[@types/Filter.types.ts:56](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Filter.types.ts#L56)

___

### FilterPayload

Ƭ **FilterPayload**: `Omit`\<[`FilterOptions`](Filter.types.md#filteroptions), ``"equalizer"``\> & \{ `equalizer?`: [`EqualizerBand`](Filter.types.md#equalizerband)[] \}

The filters object that is sent to Lavalink in a player update.

#### Defined in

[@types/Filter.types.ts:81](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Filter.types.ts#L81)

___

### KaraokeOptions

Ƭ **KaraokeOptions**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `filterBand?` | `number` |
| `filterWidth?` | `number` |
| `level?` | `number` |
| `monoLevel?` | `number` |

#### Defined in

[@types/Filter.types.ts:19](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Filter.types.ts#L19)

___

### LowPassOptions

Ƭ **LowPassOptions**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `smoothing?` | `number` |

#### Defined in

[@types/Filter.types.ts:26](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Filter.types.ts#L26)

___

### PluginFilterOptions

Ƭ **PluginFilterOptions**: `Record`\<`string`, `unknown`\>

The configuration of a single filter that is provided by a Lavalink plugin. Its schema is defined by the plugin.

#### Defined in

[@types/Filter.types.ts:51](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Filter.types.ts#L51)

___

### PluginFiltersOptions

Ƭ **PluginFiltersOptions**: `Record`\<`string`, [`PluginFilterOptions`](Filter.types.md#pluginfilteroptions)\>

The filters that are provided by Lavalink plugins, keyed by the name that each plugin registers.

#### Defined in

[@types/Filter.types.ts:54](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Filter.types.ts#L54)

___

### RotationOptions

Ƭ **RotationOptions**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `rotationHz?` | `number` |

#### Defined in

[@types/Filter.types.ts:30](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Filter.types.ts#L30)

___

### TimescaleOptions

Ƭ **TimescaleOptions**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `pitch?` | `number` |
| `rate?` | `number` |
| `speed?` | `number` |

#### Defined in

[@types/Filter.types.ts:34](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Filter.types.ts#L34)

___

### TremoloOptions

Ƭ **TremoloOptions**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `depth?` | `number` |
| `frequency?` | `number` |

#### Defined in

[@types/Filter.types.ts:40](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Filter.types.ts#L40)

___

### VibratoOptions

Ƭ **VibratoOptions**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `depth?` | `number` |
| `frequency?` | `number` |

#### Defined in

[@types/Filter.types.ts:45](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Filter.types.ts#L45)
