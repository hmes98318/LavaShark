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

`echo` filter 的選項。

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `decay` | `number` | 回音的衰減，範圍為 (0.0, 1.0]。1.0 表示不衰減 |
| `echoLength` | `number` | 回音的長度，單位為秒。必須大於 0 |

#### Defined in

[@types/LavaDSPX.types.ts:27](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaDSPX.types.ts#L27)

___

### LavaDSPXFiltersOptions

Ƭ **LavaDSPXFiltersOptions**: `Object`

LavaDSPX-Plugin 提供的 filters，以插件註冊的名稱為鍵。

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

`normalization` filter 的選項。

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `adaptive?` | `boolean` | 峰值振幅是否持續保留 |
| `maxAmplitude` | `number` | 峰值衰減後的目標振幅，範圍為 (0.0, 1.0] |

#### Defined in

[@types/LavaDSPX.types.ts:18](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaDSPX.types.ts#L18)

___

### LavaDSPXPassOptions

Ƭ **LavaDSPXPassOptions**: `Object`

`high-pass` 與 `low-pass` filters 的選項。

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `boostFactor?` | `number` | 輸出音量的倍數，必須大於 0。1.0 表示音量不變 |
| `cutoffFrequency` | `number` | 截止頻率，單位為 Hz。必須是大於 0 的整數 |

#### Defined in

[@types/LavaDSPX.types.ts:9](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaDSPX.types.ts#L9)
