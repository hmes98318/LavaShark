# Filters

管理 Player 的音訊 filters。

Lavalink 每次更新都會取代先前套用的所有 filters，因此這個類別保存完整的 filter 狀態。設定單一 filter 的 `set*` 方法只會變更本地狀態，並且可以鏈式呼叫。呼叫 [`Filters.apply`](Filters.md#apply) 將狀態傳送到節點。[`Filters.set`](Filters.md#set) 與 [`Filters.clear`](Filters.md#clear) 會取代整個狀態並立即傳送。

**`Example`**

```ts
await player.filters
    .setTimescale({ speed: 1.2 })
    .setLavaDSPXEcho({ echoLength: 0.3, decay: 0.5 })
    .apply();
```

## Table of contents

### Constructors

- [constructor](Filters.md#constructor)

### Accessors

- [active](Filters.md#active)
- [enabled](Filters.md#enabled)
- [payload](Filters.md#payload)
- [playbackRate](Filters.md#playbackrate)

### Methods

- [apply](Filters.md#apply)
- [clear](Filters.md#clear)
- [set](Filters.md#set)
- [setChannelMix](Filters.md#setchannelmix)
- [setDistortion](Filters.md#setdistortion)
- [setEqualizer](Filters.md#setequalizer)
- [setKaraoke](Filters.md#setkaraoke)
- [setLavaDSPXEcho](Filters.md#setlavadspxecho)
- [setLavaDSPXHighPass](Filters.md#setlavadspxhighpass)
- [setLavaDSPXLowPass](Filters.md#setlavadspxlowpass)
- [setLavaDSPXNormalization](Filters.md#setlavadspxnormalization)
- [setLowPass](Filters.md#setlowpass)
- [setPluginFilter](Filters.md#setpluginfilter)
- [setPluginFilters](Filters.md#setpluginfilters)
- [setRotation](Filters.md#setrotation)
- [setTimescale](Filters.md#settimescale)
- [setTremolo](Filters.md#settremolo)
- [setVibrato](Filters.md#setvibrato)

## Constructors

### constructor

• **new Filters**(`player`): [`Filters`](Filters.md)

創建一個 Filters 實例

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `player` | [`Player`](Player.md) | - |

#### Defined in

[lib/Filters.ts:68](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L68)

## Accessors

### active

• `get` **active**(): [`FilterOptions`](../types/Filter.types.md#filteroptions)

獲取啟用中 Filters 的深層副本

#### Returns

[`FilterOptions`](../types/Filter.types.md#filteroptions)

#### Defined in

[lib/Filters.ts:80](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L80)

___

### enabled

• `get` **enabled**(): `boolean`

檢查是否有任何 Filter 已啟用

#### Returns

`boolean`

#### Defined in

[lib/Filters.ts:75](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L75)

___

### payload

• `get` **payload**(): [`FilterPayload`](../types/Filter.types.md#filterpayload)

獲取傳送到 Lavalink 的 filters 物件

#### Returns

[`FilterPayload`](../types/Filter.types.md#filterpayload)

#### Defined in

[lib/Filters.ts:92](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L92)

___

### playbackRate

• `get` **playbackRate**(): `number`

這組 filters 播放歌曲的速度倍率：沒有 timescale filter 時為 `1`

#### Returns

`number`

#### Defined in

[lib/Filters.ts:315](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L315)

## Methods

### apply

▸ **apply**(): `Promise`\<`void`\>

將 filters 傳送到節點。節點會以此取代先前套用的所有 filters。當 Player 沒有節點時不執行任何操作。

#### Returns

`Promise`\<`void`\>

**`Throws`**

當節點拒絕更新時拋出

#### Defined in

[lib/Filters.ts:369](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L369)

___

### clear

▸ **clear**(): `Promise`\<`void`\>

清除所有啟用中的 Filters，並將變更傳送到節點

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Filters.ts:357](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L357)

___

### set

▸ **set**(`filters`): `Promise`\<`void`\>

取代所有 filters 並傳送到節點

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `filters` | [`FilterOptions`](../types/Filter.types.md#filteroptions) | 要設置的 filters |

#### Returns

`Promise`\<`void`\>

**`Throws`**

當 filter 未知或無效時拋出，且不會變更或傳送任何內容

#### Defined in

[lib/Filters.ts:326](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L326)

___

### setChannelMix

▸ **setChannelMix**(`options`): `this`

設置 ChannelMix filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`ChannelMixOptions`](../types/Filter.types.md#channelmixoptions) \| ``null`` | channel mix 選項 |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

#### Defined in

[lib/Filters.ts:109](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L109)

___

### setDistortion

▸ **setDistortion**(`options`): `this`

設置 Distortion filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`DistortionOptions`](../types/Filter.types.md#distortionoptions) \| ``null`` | distortion 選項 |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

#### Defined in

[lib/Filters.ts:126](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L126)

___

### setEqualizer

▸ **setEqualizer**(`options`): `this`

設置 Equalizer filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | `number`[] \| ``null`` | 等化器頻段陣列 |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

#### Defined in

[lib/Filters.ts:135](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L135)

___

### setKaraoke

▸ **setKaraoke**(`options`): `this`

設置 Karaoke filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`KaraokeOptions`](../types/Filter.types.md#karaokeoptions) \| ``null`` | karaoke 選項 |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

#### Defined in

[lib/Filters.ts:162](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L162)

___

### setLavaDSPXEcho

▸ **setLavaDSPXEcho**(`options`): `this`

設置 LavaDSPX-Plugin 的 echo filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`LavaDSPXEchoOptions`](../types/LavaDSPX.types.md#lavadspxechooptions) \| ``null`` | echo 選項，傳入 `null` 則移除該 filter |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

#### Defined in

[lib/Filters.ts:287](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L287)

___

### setLavaDSPXHighPass

▸ **setLavaDSPXHighPass**(`options`): `this`

設置 LavaDSPX-Plugin 的 high-pass filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`LavaDSPXPassOptions`](../types/LavaDSPX.types.md#lavadspxpassoptions) \| ``null`` | high-pass 選項，傳入 `null` 則移除該 filter |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

#### Defined in

[lib/Filters.ts:298](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L298)

___

### setLavaDSPXLowPass

▸ **setLavaDSPXLowPass**(`options`): `this`

設置 LavaDSPX-Plugin 的 low-pass filter。它與內建的 [`Filters.setLowPass`](Filters.md#setlowpass) 是不同的 filter。

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`LavaDSPXPassOptions`](../types/LavaDSPX.types.md#lavadspxpassoptions) \| ``null`` | low-pass 選項，傳入 `null` 則移除該 filter |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

#### Defined in

[lib/Filters.ts:310](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L310)

___

### setLavaDSPXNormalization

▸ **setLavaDSPXNormalization**(`options`): `this`

設置 LavaDSPX-Plugin 的 normalization filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`LavaDSPXNormalizationOptions`](../types/LavaDSPX.types.md#lavadspxnormalizationoptions) \| ``null`` | normalization 選項，傳入 `null` 則移除該 filter |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

#### Defined in

[lib/Filters.ts:276](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L276)

___

### setLowPass

▸ **setLowPass**(`options`): `this`

設置 LowPass filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`LowPassOptions`](../types/Filter.types.md#lowpassoptions) \| ``null`` | lowpass 選項 |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

#### Defined in

[lib/Filters.ts:172](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L172)

___

### setPluginFilter

▸ **setPluginFilter**(`name`, `options`): `this`

設置由 Lavalink 插件提供的 filter。選項的結構由插件定義，沒有任何已安裝插件註冊的名稱會被節點忽略。

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `name` | `string` | 插件註冊該 filter 所用的名稱 |
| `options` | [`PluginFilterOptions`](../types/Filter.types.md#pluginfilteroptions) \| ``null`` | filter 的選項，傳入 `null` 則移除該 filter |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

**`Throws`**

當名稱為空或選項不是物件時拋出

#### Defined in

[lib/Filters.ts:228](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L228)

___

### setPluginFilters

▸ **setPluginFilters**(`options`): `this`

取代所有由 Lavalink 插件提供的 filters

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`PluginFiltersOptions`](../types/Filter.types.md#pluginfiltersoptions) \| ``null`` | 所有插件 filter 的選項，以名稱為鍵；傳入 `null` 則全部移除 |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

**`Throws`**

當選項或其中一個 filter 不是物件時拋出，並保留先前的 filters

#### Defined in

[lib/Filters.ts:249](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L249)

___

### setRotation

▸ **setRotation**(`options`): `this`

設置 Rotation filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`RotationOptions`](../types/Filter.types.md#rotationoptions) \| ``null`` | rotation 選項 |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

#### Defined in

[lib/Filters.ts:182](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L182)

___

### setTimescale

▸ **setTimescale**(`options`): `this`

設置 Timescale filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`TimescaleOptions`](../types/Filter.types.md#timescaleoptions) \| ``null`` | timescale 選項 |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

#### Defined in

[lib/Filters.ts:194](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L194)

___

### setTremolo

▸ **setTremolo**(`options`): `this`

設置 Tremolo filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`TremoloOptions`](../types/Filter.types.md#tremolooptions) \| ``null`` | tremolo 選項 |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

#### Defined in

[lib/Filters.ts:205](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L205)

___

### setVibrato

▸ **setVibrato**(`options`): `this`

設置 Vibrato filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`VibratoOptions`](../types/Filter.types.md#vibratooptions) \| ``null`` | vibrato 選項 |

#### Returns

`this`

Filters 實例，用於鏈式呼叫

#### Defined in

[lib/Filters.ts:216](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L216)
