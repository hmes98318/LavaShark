# Player

## Table of contents

### Constructors

- [constructor](Player.md#constructor)

### Properties

- [current](Player.md#current)
- [filters](Player.md#filters)
- [guildId](Player.md#guildid)
- [moving](Player.md#moving)
- [node](Player.md#node)
- [paused](Player.md#paused)
- [playing](Player.md#playing)
- [position](Player.md#position)
- [queue](Player.md#queue)
- [repeatMode](Player.md#repeatmode)
- [selfDeaf](Player.md#selfdeaf)
- [selfMute](Player.md#selfmute)
- [state](Player.md#state)
- [textChannelId](Player.md#textchannelid)
- [voiceChannelId](Player.md#voicechannelid)
- [voiceState](Player.md#voicestate)

### Accessors

- [exactPosition](Player.md#exactposition)
- [queueDuration](Player.md#queueduration)
- [volume](Player.md#volume)

### Methods

- [addTracks](Player.md#addtracks)
- [connect](Player.md#connect)
- [destroy](Player.md#destroy)
- [disconnect](Player.md#disconnect)
- [moveNode](Player.md#movenode)
- [pause](Player.md#pause)
- [ping](Player.md#ping)
- [play](Player.md#play)
- [prioritizePlay](Player.md#prioritizeplay)
- [resume](Player.md#resume)
- [seek](Player.md#seek)
- [sendVoiceUpdate](Player.md#sendvoiceupdate)
- [setRepeatMode](Player.md#setrepeatmode)
- [setSelfDeaf](Player.md#setselfdeaf)
- [setSelfMute](Player.md#setselfmute)
- [setVoiceChannel](Player.md#setvoicechannel)
- [setVolume](Player.md#setvolume)
- [skip](Player.md#skip)
- [update](Player.md#update)
- [checkOptions](Player.md#checkoptions)

## Constructors

### constructor

• **new Player**(`lavashark`, `options`): [`Player`](Player.md)

Create a new Player instance

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `lavashark` | [`LavaShark`](LavaShark.md) | The lavashark instance |
| `options` | [`PlayerOptions`](../types/Player.types.md#playeroptions) | The player options |

#### Defined in

[lib/Player.ts:93](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L93)

## Properties

### current

• **current**: [`Track`](Track.md) \| ``null``

#### Defined in

[lib/Player.ts:52](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L52)

___

### filters

• `Readonly` **filters**: [`Filters`](Filters.md)

#### Defined in

[lib/Player.ts:42](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L42)

___

### guildId

• `Readonly` **guildId**: `string`

#### Defined in

[lib/Player.ts:41](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L41)

___

### moving

• **moving**: `boolean`

#### Defined in

[lib/Player.ts:65](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L65)

___

### node

• **node**: [`Node`](Node.md) \| ``null``

#### Defined in

[lib/Player.ts:44](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L44)

___

### paused

• **paused**: `boolean`

#### Defined in

[lib/Player.ts:60](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L60)

___

### playing

• **playing**: `boolean`

#### Defined in

[lib/Player.ts:59](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L59)

___

### position

• **position**: `number`

#### Defined in

[lib/Player.ts:57](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L57)

___

### queue

• **queue**: [`Queue`](Queue.md)

#### Defined in

[lib/Player.ts:53](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L53)

___

### repeatMode

• **repeatMode**: [`RepeatMode`](../types/enums/enums.RepeatMode.md)

#### Defined in

[lib/Player.ts:55](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L55)

___

### selfDeaf

• `Optional` **selfDeaf**: `boolean`

#### Defined in

[lib/Player.ts:49](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L49)

___

### selfMute

• `Optional` **selfMute**: `boolean`

#### Defined in

[lib/Player.ts:50](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L50)

___

### state

• **state**: [`ConnectionState`](../types/enums/enums.ConnectionState.md)

#### Defined in

[lib/Player.ts:62](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L62)

___

### textChannelId

• `Optional` **textChannelId**: `string` \| ``null``

#### Defined in

[lib/Player.ts:47](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L47)

___

### voiceChannelId

• **voiceChannelId**: `string`

#### Defined in

[lib/Player.ts:46](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L46)

___

### voiceState

• **voiceState**: [`VoiceState`](../types/Player.types.md#voicestate)

#### Defined in

[lib/Player.ts:63](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L63)

## Accessors

### exactPosition

• `get` **exactPosition**(): `number`

Gets the exact track position based on the last playerUpdate packet

#### Returns

`number`

#### Defined in

[lib/Player.ts:133](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L133)

___

### queueDuration

• `get` **queueDuration**(): `number`

Gets the queue duration in milliseconds

#### Returns

`number`

**`Deprecated`**

- Use `queue.duration` instead

#### Defined in

[lib/Player.ts:148](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L148)

___

### volume

• `get` **volume**(): `number`

Gets the volume of the player, in percentage

#### Returns

`number`

#### Defined in

[lib/Player.ts:155](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L155)

## Methods

### addTracks

▸ **addTracks**(`tracks`, `requester`): `void`

Adds one or more tracks to the queue

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `tracks` | `UnresolvedTrack` \| [`Track`](Track.md) \| (`UnresolvedTrack` \| [`Track`](Track.md))[] | The track(s) to add to the queue |
| `requester` | `User` | The requester of the track(s) |

#### Returns

`void`

#### Defined in

[lib/Player.ts:175](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L175)

___

### connect

▸ **connect**(): `Promise`\<`void`\>

Connects to the voice channel

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:194](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L194)

___

### destroy

▸ **destroy**(): `void`

Destroys the player

#### Returns

`void`

#### Defined in

[lib/Player.ts:235](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L235)

___

### disconnect

▸ **disconnect**(): `void`

Disconnects from the voice channel

#### Returns

`void`

#### Defined in

[lib/Player.ts:216](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L216)

___

### moveNode

▸ **moveNode**(`node`): `Promise`\<`void`\>

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `node` | [`Node`](Node.md) | The target node to move the player |

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:253](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L253)

___

### pause

▸ **pause**(`state?`): `Promise`\<`boolean`\>

Pause or unpause the player

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `state?` | `boolean` | `true` | Whether to pause or unpause the player |

#### Returns

`Promise`\<`boolean`\>

#### Defined in

[lib/Player.ts:386](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L386)

___

### ping

▸ **ping**(): `Promise`\<`number`\>

Gets the latency between lavalink client & node

#### Returns

`Promise`\<`number`\>

- In milliseconds

#### Defined in

[lib/Player.ts:302](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L302)

___

### play

▸ **play**(`options?`): `Promise`\<`void`\>

Plays a track

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options?` | [`PlayOptions`](../types/Player.types.md#playoptions) | Play options |

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:324](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L324)

___

### prioritizePlay

▸ **prioritizePlay**(`track`, `requester`): `Promise`\<`boolean`\>

Prioritizes playing a new track

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `track` | `UnresolvedTrack` \| [`Track`](Track.md) | The track to prioritize |
| `requester` | `User` | - |

#### Returns

`Promise`\<`boolean`\>

#### Defined in

[lib/Player.ts:363](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L363)

___

### resume

▸ **resume**(): `Promise`\<`boolean`\>

Resume the player

#### Returns

`Promise`\<`boolean`\>

#### Defined in

[lib/Player.ts:410](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L410)

___

### seek

▸ **seek**(`position`): `Promise`\<`void`\>

Seek to a specific position in the track

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `position` | `number` | The position to seek, in milliseconds |

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:446](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L446)

___

### sendVoiceUpdate

▸ **sendVoiceUpdate**(): `Promise`\<`void`\>

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:560](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L560)

___

### setRepeatMode

▸ **setRepeatMode**(`mode`): `void`

Set repeat mode for this queue

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `mode` | [`RepeatMode`](../types/enums/enums.RepeatMode.md) | The repeat mode to apply |

#### Returns

`void`

#### Defined in

[lib/Player.ts:483](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L483)

___

### setSelfDeaf

▸ **setSelfDeaf**(`state`): `void`

Sets the bot's self deaf state

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `state` | `boolean` | Whether to self deaf or not |

#### Returns

`void`

#### Defined in

[lib/Player.ts:525](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L525)

___

### setSelfMute

▸ **setSelfMute**(`state`): `void`

Sets the bot's self mute state

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `state` | `boolean` | Whether to self mute or not |

#### Returns

`void`

#### Defined in

[lib/Player.ts:538](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L538)

___

### setVoiceChannel

▸ **setVoiceChannel**(`channelId`): `void`

Sets the player voice channel

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `channelId` | `string` | The voice channel id |

#### Returns

`void`

#### Defined in

[lib/Player.ts:551](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L551)

___

### setVolume

▸ **setVolume**(`volume`): `Promise`\<`void`\>

Sets the volume of the player

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `volume` | `number` | The volume to set, an integer in the range [0, 500] |

#### Returns

`Promise`\<`void`\>

**`Throws`**

If the volume is not an integer

**`Throws`**

If the volume is outside the range [0, 500]

**`Throws`**

If the player does not have a node

#### Defined in

[lib/Player.ts:469](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L469)

___

### skip

▸ **skip**(`amount?`): `Promise`\<`boolean`\>

Skips the current playing track

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `amount?` | `number` | The amount of tracks to skip |

#### Returns

`Promise`\<`boolean`\>

#### Defined in

[lib/Player.ts:418](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L418)

___

### update

▸ **update**(`state`): `void`

Update player state

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `state` | [`PlayerState`](../types/Node.types.md#playerstate) | playerUpdate event |

#### Returns

`void`

#### Defined in

[lib/Player.ts:584](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L584)

___

### checkOptions

▸ `Static` **checkOptions**(`options`): `void`

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`PlayerOptions`](../types/Player.types.md#playeroptions) | - |

#### Returns

`void`

#### Defined in

[lib/Player.ts:71](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L71)
