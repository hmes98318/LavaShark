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

創建一個 Player 實例

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `lavashark` | [`LavaShark`](LavaShark.md) | LavaShark 實例 |
| `options` | [`PlayerOptions`](../types/Player.types.md#playeroptions) | Player 選項 |

#### Defined in

[lib/Player.ts:125](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L125)

## Properties

### current

• **current**: [`Track`](Track.md) \| ``null``

Player 目前的歌曲。因無法連到節點而沒有播放時仍會保留。

#### Defined in

[lib/Player.ts:58](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L58)

___

### filters

• `Readonly` **filters**: [`Filters`](Filters.md)

這個 Player 的音訊 filters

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

是否正在把已經開始的歌曲重新交給節點播放

#### Defined in

[lib/Player.ts:77](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L77)

___

### node

• **node**: [`Node`](Node.md) \| ``null``

為這個 Player 播放的節點；指派前以及 `destroy()` 之後為 `null`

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

節點是否正在播放歌曲（包含暫停中）

#### Defined in

[lib/Player.ts:68](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L68)

___

### position

• **position**: `number`

節點上次回報或 Player 變更時，在目前歌曲中的位置，以毫秒為單位

#### Defined in

[lib/Player.ts:65](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L65)

___

### queue

• **queue**: [`Queue`](Queue.md)

目前歌曲之後要播放的歌曲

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

語音連線的狀態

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

節點連線所用的 Discord 語音資訊

#### Defined in

[lib/Player.ts:74](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L74)

## Accessors

### exactPosition

• `get` **exactPosition**(): `number`

取得目前在歌曲中的位置，包含自 `position` 取得後經過的時間

#### Returns

`number`

#### Defined in

[lib/Player.ts:179](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L179)

___

### volume

• `get` **volume**(): `number`

獲取播放器的音量，以百分比表示

#### Returns

`number`

#### Defined in

[lib/Player.ts:191](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L191)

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

[lib/Player.ts:214](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L214)

___

### connect

▸ **connect**(): `Promise`\<`void`\>

連接到語音頻道

#### Returns

`Promise`\<`void`\>

**`Throws`**

Player 已摧毀，或沒有已連線的節點時

#### Defined in

[lib/Player.ts:228](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L228)

___

### destroy

▸ **destroy**(): `Promise`\<`void`\>

摧毀 Player。方法返回時 Player 已經移除；回傳的 promise 用來等待節點也丟棄它。已經摧毀的 Player 不會有任何動作。

#### Returns

`Promise`\<`void`\>

不會 reject，無法通知節點時以 `error` 事件回報

#### Defined in

[lib/Player.ts:301](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L301)

___

### disconnect

▸ **disconnect**(): `void`

與語音頻道斷開連接

#### Returns

`void`

#### Defined in

[lib/Player.ts:253](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L253)

___

### handleTrackEnd

▸ **handleTrackEnd**(`reason`): `void`

對 Lavalink 回報結束的歌曲進行重播，或換到下一首

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `reason` | [`TrackEndReason`](../types/Node.types.md#trackendreason) | 歌曲結束的原因 |

#### Returns

`void`

#### Defined in

[lib/Player.ts:627](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L627)

___

### handleTrackException

▸ **handleTrackException**(`event`): `void`

回報 Lavalink 發生例外的歌曲，並避免它被重播。Lavalink 會自行結束該歌曲，而且結束回報可能早於例外。

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `event` | [`TrackExceptionEvent`](../types/interfaces/Node.types.TrackExceptionEvent.md) | Lavalink 的事件 |

#### Returns

`void`

#### Defined in

[lib/Player.ts:668](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L668)

___

### handleVoiceLeave

▸ **handleVoiceLeave**(): `void`

記錄 Discord 已將 Player 移出語音頻道

#### Returns

`void`

#### Defined in

[lib/Player.ts:276](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L276)

___

### holdPosition

▸ **holdPosition**(): `void`

停止計算播放位置，用於失去聯繫的節點：它最後播放到哪裡無法得知，到 Player 還原前的這段時間不能被跳過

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
| `node` | [`Node`](Node.md) | 將 Player 移動到的目標節點 |

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:326](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L326)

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

[lib/Player.ts:465](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L465)

___

### ping

▸ **ping**(): `Promise`\<`number`\>

獲取 Lavalink 客戶端與節點之間的延遲

#### Returns

`Promise`\<`number`\>

- 以毫秒為單位

#### Defined in

[lib/Player.ts:404](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L404)

___

### play

▸ **play**(`options?`): `Promise`\<`void`\>

播放目前的歌曲，沒有目前歌曲時播放隊列的下一首。隊列中無法解析的歌曲，或 Lavalink 拒絕播放的歌曲，會以 `trackException` 回報並改試下一首；沒有歌曲可播時接著發出 `queueEnd`。Player 正在切換歌曲時呼叫，會併入同一次切換。

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options?` | [`PlayOptions`](../types/Player.types.md#playoptions) | 播放選項 |

#### Returns

`Promise`\<`void`\>

**`Throws`**

沒有目前歌曲也沒有隊列歌曲，或無法連到節點時

#### Defined in

[lib/Player.ts:429](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L429)

___

### prioritizePlay

▸ **prioritizePlay**(`track`, `requester`): `Promise`\<`boolean`\>

優先播放新歌曲

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `track` | `UnresolvedTrack` \| [`Track`](Track.md) | 要優先播放的歌曲 |
| `requester` | `User` | - |

#### Returns

`Promise`\<`boolean`\>

#### Defined in

[lib/Player.ts:441](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L441)

___

### refreshVoice

▸ **refreshVoice**(): `void`

重新把語音資訊傳給節點，用於沒有呼叫端等待結果的事件

#### Returns

`void`

#### Defined in

[lib/Player.ts:960](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L960)

___

### rejoin

▸ **rejoin**(): `Promise`\<`void`\>

離開語音頻道後重新加入。用於被 Discord 結束的語音 session：加入 bot 仍在其中的頻道不會取得新的語音資訊。

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:291](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L291)

___

### restore

▸ **restore**(): `Promise`\<`void`\>

把這個 Player 的語音連線和播放狀態交給尚未持有它們的節點

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Player.ts:354](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L354)

___

### resume

▸ **resume**(): `Promise`\<`boolean`\>

恢復播放

#### Returns

`Promise`\<`boolean`\>

#### Defined in

[lib/Player.ts:493](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L493)

___

### seek

▸ **seek**(`position`): `Promise`\<`void`\>

在歌曲中跳轉到特定位置。直播串流和無法跳轉的歌曲不會有任何動作。

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `position` | `number` | 要跳轉到的位置，以毫秒為單位 |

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

記錄剛傳給節點的 filters 播放歌曲的速度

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

為這個隊列設置重複模式

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `mode` | [`RepeatMode`](../types/enums/enums.RepeatMode.md) | 要設置的重複模式 |

#### Returns

`void`

#### Defined in

[lib/Player.ts:608](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L608)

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

[lib/Player.ts:894](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L894)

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

[lib/Player.ts:908](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L908)

___

### setVoiceChannel

▸ **setVoiceChannel**(`channelId`): `Promise`\<`void`\>

設置 Player 的語音頻道並加入

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `channelId` | `string` | 語音頻道 ID |

#### Returns

`Promise`\<`void`\>

**`Throws`**

沒有已連線的節點時

#### Defined in

[lib/Player.ts:923](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L923)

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

[lib/Player.ts:594](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L594)

___

### skip

▸ **skip**(`amount?`): `Promise`\<`boolean`\>

跳過正在播放的歌曲，單曲循環中也一樣。循環隊列會把它排回隊列。

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `amount?` | `number` | `1` | 要跳過的歌曲數量，包含正在播放的這首 |

#### Returns

`Promise`\<`boolean`\>

沒有正在播放的歌曲或節點未接受時為 `false`

**`Throws`**

數量不是整數時

**`Throws`**

數量小於 1 時

#### Defined in

[lib/Player.ts:504](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L504)

___

### stop

▸ **stop**(): `Promise`\<`boolean`\>

停止播放：清空隊列並結束目前歌曲，且不會重播。接著發出 `queueEnd`，循環模式保留。

#### Returns

`Promise`\<`boolean`\>

沒有正在播放的歌曲或節點未接受時為 `false`

#### Defined in

[lib/Player.ts:538](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Player.ts#L538)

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
