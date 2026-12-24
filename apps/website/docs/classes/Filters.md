# Filters

Manages the audio filters of a player.

Lavalink replaces all previously applied filters with every update, so this class keeps the complete filter state. The `set*` methods that configure a single filter only change that local state and can be chained. Call [`Filters.apply`](Filters.md#apply) to send the state to the node. [`Filters.set`](Filters.md#set) and [`Filters.clear`](Filters.md#clear) replace the whole state and send it immediately.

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

Creates an instance of filters

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `player` | [`Player`](Player.md) | - |

#### Defined in

[lib/Filters.ts:68](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L68)

## Accessors

### active

• `get` **active**(): [`FilterOptions`](../types/Filter.types.md#filteroptions)

Gets a deep copy of the active filters

#### Returns

[`FilterOptions`](../types/Filter.types.md#filteroptions)

#### Defined in

[lib/Filters.ts:80](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L80)

___

### enabled

• `get` **enabled**(): `boolean`

Checks if some filter is enabled

#### Returns

`boolean`

#### Defined in

[lib/Filters.ts:75](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L75)

___

### payload

• `get` **payload**(): [`FilterPayload`](../types/Filter.types.md#filterpayload)

Gets the filters object that is sent to Lavalink

#### Returns

[`FilterPayload`](../types/Filter.types.md#filterpayload)

#### Defined in

[lib/Filters.ts:92](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L92)

___

### playbackRate

• `get` **playbackRate**(): `number`

How fast these filters play through a track: `1` without a timescale filter

#### Returns

`number`

#### Defined in

[lib/Filters.ts:315](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L315)

## Methods

### apply

▸ **apply**(): `Promise`\<`void`\>

Sends the filters to the node. The node replaces all previously applied filters with them. Does nothing while the player has no node.

#### Returns

`Promise`\<`void`\>

**`Throws`**

If the node rejects the update

#### Defined in

[lib/Filters.ts:369](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L369)

___

### clear

▸ **clear**(): `Promise`\<`void`\>

Clears all active filters and sends the change to the node

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Filters.ts:357](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L357)

___

### set

▸ **set**(`filters`): `Promise`\<`void`\>

Replaces all filters and sends them to the node

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `filters` | [`FilterOptions`](../types/Filter.types.md#filteroptions) | The filters to set |

#### Returns

`Promise`\<`void`\>

**`Throws`**

If a filter is unknown or invalid. Nothing is changed or sent

#### Defined in

[lib/Filters.ts:326](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L326)

___

### setChannelMix

▸ **setChannelMix**(`options`): `this`

Sets ChannelMix filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`ChannelMixOptions`](../types/Filter.types.md#channelmixoptions) \| ``null`` | The channel mix options |

#### Returns

`this`

The filters instance, for chaining calls

#### Defined in

[lib/Filters.ts:109](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L109)

___

### setDistortion

▸ **setDistortion**(`options`): `this`

Sets Distortion filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`DistortionOptions`](../types/Filter.types.md#distortionoptions) \| ``null`` | The distortion options |

#### Returns

`this`

The filters instance, for chaining calls

#### Defined in

[lib/Filters.ts:126](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L126)

___

### setEqualizer

▸ **setEqualizer**(`options`): `this`

Sets Equalizer filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | `number`[] \| ``null`` | The equalizer band array |

#### Returns

`this`

The filters instance, for chaining calls

#### Defined in

[lib/Filters.ts:135](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L135)

___

### setKaraoke

▸ **setKaraoke**(`options`): `this`

Sets Karaoke filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`KaraokeOptions`](../types/Filter.types.md#karaokeoptions) \| ``null`` | The karaoke options |

#### Returns

`this`

The filters instance, for chaining calls

#### Defined in

[lib/Filters.ts:162](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L162)

___

### setLavaDSPXEcho

▸ **setLavaDSPXEcho**(`options`): `this`

Sets the echo filter of LavaDSPX-Plugin

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`LavaDSPXEchoOptions`](../types/LavaDSPX.types.md#lavadspxechooptions) \| ``null`` | The echo options, or `null` to remove the filter |

#### Returns

`this`

The filters instance, for chaining calls

#### Defined in

[lib/Filters.ts:287](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L287)

___

### setLavaDSPXHighPass

▸ **setLavaDSPXHighPass**(`options`): `this`

Sets the high-pass filter of LavaDSPX-Plugin

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`LavaDSPXPassOptions`](../types/LavaDSPX.types.md#lavadspxpassoptions) \| ``null`` | The high-pass options, or `null` to remove the filter |

#### Returns

`this`

The filters instance, for chaining calls

#### Defined in

[lib/Filters.ts:298](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L298)

___

### setLavaDSPXLowPass

▸ **setLavaDSPXLowPass**(`options`): `this`

Sets the low-pass filter of LavaDSPX-Plugin. It is a different filter than the built-in [`Filters.setLowPass`](Filters.md#setlowpass).

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`LavaDSPXPassOptions`](../types/LavaDSPX.types.md#lavadspxpassoptions) \| ``null`` | The low-pass options, or `null` to remove the filter |

#### Returns

`this`

The filters instance, for chaining calls

#### Defined in

[lib/Filters.ts:310](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L310)

___

### setLavaDSPXNormalization

▸ **setLavaDSPXNormalization**(`options`): `this`

Sets the normalization filter of LavaDSPX-Plugin

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`LavaDSPXNormalizationOptions`](../types/LavaDSPX.types.md#lavadspxnormalizationoptions) \| ``null`` | The normalization options, or `null` to remove the filter |

#### Returns

`this`

The filters instance, for chaining calls

#### Defined in

[lib/Filters.ts:276](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L276)

___

### setLowPass

▸ **setLowPass**(`options`): `this`

Sets LowPass filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`LowPassOptions`](../types/Filter.types.md#lowpassoptions) \| ``null`` | The lowpass options |

#### Returns

`this`

The filters instance, for chaining calls

#### Defined in

[lib/Filters.ts:172](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L172)

___

### setPluginFilter

▸ **setPluginFilter**(`name`, `options`): `this`

Sets a filter that is provided by a Lavalink plugin. The schema of the options is defined by the plugin, and the node ignores names that no installed plugin registers.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `name` | `string` | The name that the plugin registers the filter with |
| `options` | [`PluginFilterOptions`](../types/Filter.types.md#pluginfilteroptions) \| ``null`` | The options of the filter, or `null` to remove the filter |

#### Returns

`this`

The filters instance, for chaining calls

**`Throws`**

If the name is empty or the options are not an object

#### Defined in

[lib/Filters.ts:228](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L228)

___

### setPluginFilters

▸ **setPluginFilters**(`options`): `this`

Replaces all filters that are provided by Lavalink plugins

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`PluginFiltersOptions`](../types/Filter.types.md#pluginfiltersoptions) \| ``null`` | The options of every plugin filter, keyed by name, or `null` to remove all of them |

#### Returns

`this`

The filters instance, for chaining calls

**`Throws`**

If the options or one of the filters are not an object. The previous filters are kept

#### Defined in

[lib/Filters.ts:249](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L249)

___

### setRotation

▸ **setRotation**(`options`): `this`

Sets Rotation filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`RotationOptions`](../types/Filter.types.md#rotationoptions) \| ``null`` | The rotation options |

#### Returns

`this`

The filters instance, for chaining calls

#### Defined in

[lib/Filters.ts:182](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L182)

___

### setTimescale

▸ **setTimescale**(`options`): `this`

Sets Timescale filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`TimescaleOptions`](../types/Filter.types.md#timescaleoptions) \| ``null`` | The timescale options |

#### Returns

`this`

The filters instance, for chaining calls

#### Defined in

[lib/Filters.ts:194](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L194)

___

### setTremolo

▸ **setTremolo**(`options`): `this`

Sets Tremolo filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`TremoloOptions`](../types/Filter.types.md#tremolooptions) \| ``null`` | The tremolo options |

#### Returns

`this`

The filters instance, for chaining calls

#### Defined in

[lib/Filters.ts:205](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L205)

___

### setVibrato

▸ **setVibrato**(`options`): `this`

Sets Vibrato filter

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`VibratoOptions`](../types/Filter.types.md#vibratooptions) \| ``null`` | The vibrato options |

#### Returns

`this`

The filters instance, for chaining calls

#### Defined in

[lib/Filters.ts:216](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Filters.ts#L216)
