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
- [volume](Player.md#volume)

### Methods

- [addTracks](Player.md#addtracks)
- [connect](Player.md#connect)
- [destroy](Player.md#destroy)
- [disconnect](Player.md#disconnect)
- [handleTrackEnd](Player.md#handletrackend)
- [handleTrackException](Player.md#handletrackexception)
- [handleVoiceLeave](Player.md#handlevoiceleave)
- [holdPosition](Player.md#holdposition)
- [moveNode](Player.md#movenode)
- [pause](Player.md#pause)
- [ping](Player.md#ping)
- [play](Player.md#play)
- [prioritizePlay](Player.md#prioritizeplay)
- [refreshVoice](Player.md#refreshvoice)
- [rejoin](Player.md#rejoin)
- [restore](Player.md#restore)
- [resume](Player.md#resume)
- [seek](Player.md#seek)
- [sendVoiceUpdate](Player.md#sendvoiceupdate)
- [setPlaybackRate](Player.md#setplaybackrate)
- [setRepeatMode](Player.md#setrepeatmode)
- [setSelfDeaf](Player.md#setselfdeaf)
- [setSelfMute](Player.md#setselfmute)
- [setVoiceChannel](Player.md#setvoicechannel)
- [setVolume](Player.md#setvolume)
- [skip](Player.md#skip)
- [stop](Player.md#stop)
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

[lib/Player.ts:125](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L125)

## Properties

### current

• **current**: [`Track`](Track.md) \| ``null``

The track the player is on. It is kept when the node could not be reached to play it.

#### Defined in

[lib/Player.ts:58](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L58)

___

### filters

• `Readonly` **filters**: [`Filters`](Filters.md)

The audio filters of this player

#### Defined in

[lib/Player.ts:46](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L46)

___

### guildId

• `Readonly` **guildId**: `string`

#### Defined in

[lib/Player.ts:44](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L44)

___

### moving

• **moving**: `boolean`

Whether a track that already started is being given to a node again

#### Defined in

[lib/Player.ts:77](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L77)

___

### node

• **node**: [`Node`](Node.md) \| ``null``

The node that plays for this player, `null` until one is assigned and after `destroy()`

#### Defined in

[lib/Player.ts:49](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L49)

___

### paused

• **paused**: `boolean`

#### Defined in

[lib/Player.ts:69](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L69)

___

### playing

• **playing**: `boolean`

Whether the node is playing a track, a paused one included

#### Defined in

[lib/Player.ts:68](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L68)

___

### position

• **position**: `number`

The position in the current track when the node last reported it or the player changed it, in milliseconds

#### Defined in

[lib/Player.ts:65](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L65)

___

### queue

• **queue**: [`Queue`](Queue.md)

The tracks that play after the current one

#### Defined in

[lib/Player.ts:60](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L60)

___

### repeatMode

• **repeatMode**: [`RepeatMode`](../types/enums/enums.RepeatMode.md)

#### Defined in

[lib/Player.ts:62](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L62)

___

### selfDeaf

• `Optional` **selfDeaf**: `boolean`

#### Defined in

[lib/Player.ts:54](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L54)

___

### selfMute

• `Optional` **selfMute**: `boolean`

#### Defined in

[lib/Player.ts:55](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L55)

___

### state

• **state**: [`ConnectionState`](../types/enums/enums.ConnectionState.md)

The state of the voice connection

#### Defined in

[lib/Player.ts:72](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L72)

___

### textChannelId

• `Optional` **textChannelId**: `string` \| ``null``

#### Defined in

[lib/Player.ts:52](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L52)

___

### voiceChannelId

• **voiceChannelId**: `string`

#### Defined in

[lib/Player.ts:51](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L51)

___

### voiceState

• **voiceState**: [`VoiceState`](../types/Player.types.md#voicestate)

The voice details from Discord that the node connects with

#### Defined in

[lib/Player.ts:74](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L74)

## Accessors

### exactPosition

• `get` **exactPosition**(): `number`

Gets the position in the track now, counting the time since `position` was taken

#### Returns

`number`

#### Defined in

[lib/Player.ts:179](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L179)

___

### volume

• `get` **volume**(): `number`

Gets the volume of the player, in percentage

#### Returns

`number`

#### Defined in

[lib/Player.ts:191](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L191)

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

[lib/Player.ts:214](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L214)

___

### connect

▸ **connect**(): `Promise`\<`void`\>

Connects to the voice channel

#### Returns

`Promise`\<`void`\>

**`Throws`**

If the player is destroyed, or no node is connected

#### Defined in

[lib/Player.ts:228](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L228)

___

### destroy

▸ **destroy**(): `Promise`\<`void`\>

Destroys the player. It is gone when this returns; the promise is for the node to have dropped it too. Does nothing when the player is destroyed already.

#### Returns

`Promise`\<`void`\>

Never rejects, a node that cannot be told is reported with `error`

#### Defined in

[lib/Player.ts:301](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L301)

___

### disconnect

▸ **disconnect**(): `void`

Disconnects from the voice channel

#### Returns

`void`

#### Defined in

[lib/Player.ts:253](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L253)

___

### handleTrackEnd

▸ **handleTrackEnd**(`reason`): `void`

Repeats or moves past the track that Lavalink reports the end of

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `reason` | [`TrackEndReason`](../types/Node.types.md#trackendreason) | Why the track ended |

#### Returns

`void`

#### Defined in

[lib/Player.ts:627](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L627)

___

### handleTrackException

▸ **handleTrackException**(`event`): `void`

Reports the track of an exception Lavalink raised, and keeps it from being repeated. Lavalink ends the track by itself, and can report that end before the exception.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `event` | [`TrackExceptionEvent`](../types/interfaces/Node.types.TrackExceptionEvent.md) | The event of Lavalink |

#### Returns

`void`

#### Defined in

[lib/Player.ts:668](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L668)

___

### handleVoiceLeave

▸ **handleVoiceLeave**(): `void`

Takes note that Discord removed the player from its voice channel

#### Returns

`void`

#### Defined in

[lib/Player.ts:276](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L276)

___

### holdPosition

▸ **holdPosition**(): `void`

Stops counting the position, for a node that can no longer be heard from: what it played last is not known, and the time until the player is restored must not be skipped

#### Returns

`void`

#### Defined in

[lib/Player.ts:827](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L827)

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

[lib/Player.ts:326](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L326)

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

[lib/Player.ts:465](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L465)

___

### ping

▸ **ping**(): `Promise`\<`number`\>

Gets the latency between lavalink client & node

#### Returns

`Promise`\<`number`\>

- In milliseconds

#### Defined in

[lib/Player.ts:404](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L404)

___

### play

▸ **play**(`options?`): `Promise`\<`void`\>

Plays the current track, or the next one of the queue when there is none. A queued track that cannot be resolved, or a track that Lavalink refuses, is reported with `trackException` and the next one is tried; `queueEnd` follows when none is left. A call made while the player is moving to a track joins that move.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options?` | [`PlayOptions`](../types/Player.types.md#playoptions) | Play options |

#### Returns

`Promise`\<`void`\>

**`Throws`**

If there is neither a current nor a queued track, or if the node cannot be reached

#### Defined in

[lib/Player.ts:429](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L429)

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

[lib/Player.ts:441](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L441)

___

### refreshVoice

▸ **refreshVoice**(): `void`

Sends the voice details to the node again, for the events that no caller waits on

#### Returns

`void`

#### Defined in

[lib/Player.ts:960](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L960)

___

### rejoin

▸ **rejoin**(): `Promise`\<`void`\>

Leaves the voice channel and joins it again. For a voice session that Discord ended: joining the channel the bot is still in does not hand out new voice details.

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:291](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L291)

___

### restore

▸ **restore**(): `Promise`\<`void`\>

Gives the voice connection and the playback of this player to its node, which has none of them

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:354](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L354)

___

### resume

▸ **resume**(): `Promise`\<`boolean`\>

Resume the player

#### Returns

`Promise`\<`boolean`\>

#### Defined in

[lib/Player.ts:493](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L493)

___

### seek

▸ **seek**(`position`): `Promise`\<`void`\>

Seek to a specific position in the track. A live stream and a track that cannot be sought are left alone.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `position` | `number` | The position to seek, in milliseconds |

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:568](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L568)

___

### sendVoiceUpdate

▸ **sendVoiceUpdate**(): `Promise`\<`void`\>

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:932](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L932)

___

### setPlaybackRate

▸ **setPlaybackRate**(`playbackRate`): `void`

Takes note of the speed that the filters the node was just given play the track at

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `playbackRate` | `number` | - |

#### Returns

`void`

#### Defined in

[lib/Player.ts:836](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L836)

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

[lib/Player.ts:608](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L608)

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

[lib/Player.ts:894](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L894)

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

[lib/Player.ts:908](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L908)

___

### setVoiceChannel

▸ **setVoiceChannel**(`channelId`): `Promise`\<`void`\>

Sets the player voice channel and joins it

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `channelId` | `string` | The voice channel id |

#### Returns

`Promise`\<`void`\>

**`Throws`**

If no node is connected

#### Defined in

[lib/Player.ts:923](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L923)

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

[lib/Player.ts:594](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L594)

___

### skip

▸ **skip**(`amount?`): `Promise`\<`boolean`\>

Skips the current playing track, also when it is being repeated. A repeating queue takes it back.

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `amount?` | `number` | `1` | The amount of tracks to skip, the playing one included |

#### Returns

`Promise`\<`boolean`\>

`false` if nothing is playing or the node did not accept it

**`Throws`**

If the amount is not an integer

**`Throws`**

If the amount is less than 1

#### Defined in

[lib/Player.ts:504](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L504)

___

### stop

▸ **stop**(): `Promise`\<`boolean`\>

Stops the playback: clears the queue and ends the current track, which is not repeated. `queueEnd` follows, and the repeat mode is kept.

#### Returns

`Promise`\<`boolean`\>

`false` if nothing is playing or the node did not accept it

#### Defined in

[lib/Player.ts:538](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L538)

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

[lib/Player.ts:969](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L969)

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

[lib/Player.ts:103](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L103)
