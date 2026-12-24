# Track

Lavalink 可以播放的歌曲

## Table of contents

### Constructors

- [constructor](Track.md#constructor)

### Properties

- [author](Track.md#author)
- [duration](Track.md#duration)
- [encoded](Track.md#encoded)
- [identifier](Track.md#identifier)
- [isSeekable](Track.md#isseekable)
- [isStream](Track.md#isstream)
- [metadata](Track.md#metadata)
- [position](Track.md#position)
- [requester](Track.md#requester)
- [source](Track.md#source)
- [title](Track.md#title)
- [uri](Track.md#uri)

### Accessors

- [thumbnail](Track.md#thumbnail)

### Methods

- [setRequester](Track.md#setrequester)

## Constructors

### constructor

• **new Track**(`data`): [`Track`](Track.md)

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `data` | [`ITrack`](../types/interfaces/Track.types.ITrack.md) | Lavalink 回傳的歌曲資料 |

#### Defined in

[lib/queue/Track.ts:36](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L36)

## Properties

### author

• `Readonly` **author**: `string`

#### Defined in

[lib/queue/Track.ts:13](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L13)

___

### duration

• `Readonly` **duration**: [`Timestamp`](../types/interfaces/Track.types.Timestamp.md)

歌曲長度；直播串流為 `0`，標示為 `LIVE`

#### Defined in

[lib/queue/Track.ts:15](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L15)

___

### encoded

• **encoded**: `string`

Lavalink 播放歌曲所用的 base64 資料

#### Defined in

[lib/queue/Track.ts:27](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L27)

___

### identifier

• `Readonly` **identifier**: `string`

歌曲在其來源的識別碼

#### Defined in

[lib/queue/Track.ts:10](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L10)

___

### isSeekable

• `Readonly` **isSeekable**: `boolean`

#### Defined in

[lib/queue/Track.ts:18](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L18)

___

### isStream

• `Readonly` **isStream**: `boolean`

歌曲是否為直播串流

#### Defined in

[lib/queue/Track.ts:20](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L20)

___

### metadata

• `Optional` **metadata**: [`Metadata`](../types/LavaShark.types.md#metadata)

解析出這首歌曲的 `UnresolvedTrack` 資訊

#### Defined in

[lib/queue/Track.ts:29](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L29)

___

### position

• `Optional` **position**: `number`

歌曲載入時的位置，以毫秒為單位

#### Defined in

[lib/queue/Track.ts:25](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L25)

___

### requester

• **requester**: `User` \| ``null``

點播者，由 `Player.addTracks` 設定

#### Defined in

[lib/queue/Track.ts:23](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L23)

___

### source

• `Readonly` **source**: `string`

載入這首歌曲的 Lavalink source manager

#### Defined in

[lib/queue/Track.ts:17](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L17)

___

### title

• `Readonly` **title**: `string`

#### Defined in

[lib/queue/Track.ts:12](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L12)

___

### uri

• `Readonly` **uri**: `string`

#### Defined in

[lib/queue/Track.ts:11](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L11)

## Accessors

### thumbnail

• `get` **thumbnail**(): `string` \| ``null``

歌曲封面，來源沒有提供時為 `null`

#### Returns

`string` \| ``null``

#### Defined in

[lib/queue/Track.ts:55](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L55)

## Methods

### setRequester

▸ **setRequester**(`requester`): `void`

設定點播者

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `requester` | `User` \| ``null`` | - |

#### Returns

`void`

#### Defined in

[lib/queue/Track.ts:66](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L66)
