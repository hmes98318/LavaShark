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

創建一個 Player 實例

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `lavashark` | [`LavaShark`](LavaShark.md) | LavaShark 實例 |
| `options` | [`PlayerOptions`](../types/Player.types.md#playeroptions) | Player 選項 |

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

根據上次 playerUpdate 數據包獲取準確的 track 位置

#### Returns

`number`

#### Defined in

[lib/Player.ts:133](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L133)

___

### queueDuration

• `get` **queueDuration**(): `number`

獲取隊列的持續時間，以毫秒為單位

#### Returns

`number`

**`Deprecated`**

- 請改用 `queue.duration`

#### Defined in

[lib/Player.ts:148](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L148)

___

### volume

• `get` **volume**(): `number`

獲取播放器的音量，以百分比表示

#### Returns

`number`

#### Defined in

[lib/Player.ts:155](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L155)

## Methods

### addTracks

▸ **addTracks**(`tracks`, `requester`): `void`

將一個或多個歌曲添加到隊列

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `tracks` | `UnresolvedTrack` \| [`Track`](Track.md) \| (`UnresolvedTrack` \| [`Track`](Track.md))[] | 要添加到隊列的歌曲 |
| `requester` | `User` | 歌曲的請求者 |

#### Returns

`void`

#### Defined in

[lib/Player.ts:175](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L175)

___

### connect

▸ **connect**(): `Promise`\<`void`\>

連接到語音頻道

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:194](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L194)

___

### destroy

▸ **destroy**(): `void`

摧毀 Player

#### Returns

`void`

#### Defined in

[lib/Player.ts:235](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L235)

___

### disconnect

▸ **disconnect**(): `void`

與語音頻道斷開連接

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
| `node` | [`Node`](Node.md) | 將 Player 移動到的目標節點 |

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:253](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L253)

___

### pause

▸ **pause**(`state?`): `Promise`\<`boolean`\>

暫停或取消暫停 Player

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `state?` | `boolean` | `true` | 是暫停還是取消暫停 Player |

#### Returns

`Promise`\<`boolean`\>

#### Defined in

[lib/Player.ts:386](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L386)

___

### ping

▸ **ping**(): `Promise`\<`number`\>

獲取 Lavalink 客戶端與節點之間的延遲

#### Returns

`Promise`\<`number`\>

- 以毫秒為單位

#### Defined in

[lib/Player.ts:302](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L302)

___

### play

▸ **play**(`options?`): `Promise`\<`void`\>

播放曲目

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options?` | [`PlayOptions`](../types/Player.types.md#playoptions) | 播放選項 |

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:324](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L324)

___

### prioritizePlay

▸ **prioritizePlay**(`track`, `requester`): `Promise`\<`boolean`\>

優先播放新曲目

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `track` | `UnresolvedTrack` \| [`Track`](Track.md) | 要優先播放的曲目 |
| `requester` | `User` | - |

#### Returns

`Promise`\<`boolean`\>

#### Defined in

[lib/Player.ts:363](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L363)

___

### resume

▸ **resume**(): `Promise`\<`boolean`\>

恢復播放

#### Returns

`Promise`\<`boolean`\>

#### Defined in

[lib/Player.ts:410](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L410)

___

### seek

▸ **seek**(`position`): `Promise`\<`void`\>

在音軌中跳轉到特定位置

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `position` | `number` | 要跳轉到的位置，以毫秒為單位 |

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

為這個隊列設置重複模式

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `mode` | [`RepeatMode`](../types/enums/enums.RepeatMode.md) | 要設置的重複模式 |

#### Returns

`void`

#### Defined in

[lib/Player.ts:483](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L483)

___

### setSelfDeaf

▸ **setSelfDeaf**(`state`): `void`

設置機器人的自身拒聽狀態

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `state` | `boolean` | 是否拒聽 |

#### Returns

`void`

#### Defined in

[lib/Player.ts:525](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L525)

___

### setSelfMute

▸ **setSelfMute**(`state`): `void`

設置機器人的自身靜音狀態

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `state` | `boolean` | 是否靜音 |

#### Returns

`void`

#### Defined in

[lib/Player.ts:538](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L538)

___

### setVoiceChannel

▸ **setVoiceChannel**(`channelId`): `void`

設置 Player 的語音頻道

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `channelId` | `string` | 語音頻道 ID |

#### Returns

`void`

#### Defined in

[lib/Player.ts:551](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L551)

___

### setVolume

▸ **setVolume**(`volume`): `Promise`\<`void`\>

設置播放器的音量

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `volume` | `number` | 要設置的音量，範圍 [0, 500] 的整數 |

#### Returns

`Promise`\<`void`\>

**`Throws`**

當音量不是整數時拋出

**`Throws`**

當音量超出 [0, 500] 範圍時拋出

**`Throws`**

當 Player 沒有節點時拋出

#### Defined in

[lib/Player.ts:469](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L469)

___

### skip

▸ **skip**(`amount?`): `Promise`\<`boolean`\>

跳過正在播放的歌曲

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `amount?` | `number` | 要跳過的歌曲數量 |

#### Returns

`Promise`\<`boolean`\>

#### Defined in

[lib/Player.ts:418](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/lib/Player.ts#L418)

___

### update

▸ **update**(`state`): `void`

更新 Player 狀態

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `state` | [`PlayerState`](../types/Node.types.md#playerstate) | playerUpdate 事件 |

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
