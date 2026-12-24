# @types/LavaDSPX

## Table of contents

### Type Aliases

- [LavaDSPXEchoOptions](LavaDSPX.types.md#lavadspxechooptions)
- [LavaDSPXFiltersOptions](LavaDSPX.types.md#lavadspxfiltersoptions)
- [LavaDSPXNormalizationOptions](LavaDSPX.types.md#lavadspxnormalizationoptions)
- [LavaDSPXPassOptions](LavaDSPX.types.md#lavadspxpassoptions)

## Type Aliases

### LavaDSPXEchoOptions

Ƭ **LavaDSPXEchoOptions**: `Object`

Options of the `echo` filter.

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `decay` | `number` | The decay of the echo, in the range (0.0, 1.0]. 1.0 means no decay |
| `echoLength` | `number` | The length of the echo, in seconds. Greater than 0 |

#### Defined in

[@types/LavaDSPX.types.ts:27](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaDSPX.types.ts#L27)

___

### LavaDSPXFiltersOptions

Ƭ **LavaDSPXFiltersOptions**: `Object`

The filters that are exposed by LavaDSPX-Plugin, keyed by the names that the plugin registers.

#### Type declaration

| Name | Type |
| :------ | :------ |
| `echo?` | [`LavaDSPXEchoOptions`](LavaDSPX.types.md#lavadspxechooptions) |
| `high-pass?` | [`LavaDSPXPassOptions`](LavaDSPX.types.md#lavadspxpassoptions) |
| `low-pass?` | [`LavaDSPXPassOptions`](LavaDSPX.types.md#lavadspxpassoptions) |
| `normalization?` | [`LavaDSPXNormalizationOptions`](LavaDSPX.types.md#lavadspxnormalizationoptions) |

#### Defined in

[@types/LavaDSPX.types.ts:36](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaDSPX.types.ts#L36)

___

### LavaDSPXNormalizationOptions

Ƭ **LavaDSPXNormalizationOptions**: `Object`

Options of the `normalization` filter.

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `adaptive?` | `boolean` | Whether peak amplitudes persist |
| `maxAmplitude` | `number` | The amplitude that peaks are attenuated to, in the range (0.0, 1.0] |

#### Defined in

[@types/LavaDSPX.types.ts:18](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaDSPX.types.ts#L18)

___

### LavaDSPXPassOptions

Ƭ **LavaDSPXPassOptions**: `Object`

Options of the `high-pass` and `low-pass` filters.

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `boostFactor?` | `number` | The volume multiplier of the output, greater than 0. 1.0 means no volume change |
| `cutoffFrequency` | `number` | The cutoff frequency, in Hz. An integer greater than 0 |

#### Defined in

[@types/LavaDSPX.types.ts:9](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaDSPX.types.ts#L9)
