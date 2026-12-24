# Track

A track that Lavalink can play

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
| `data` | [`ITrack`](../types/interfaces/Track.types.ITrack.md) | A track as Lavalink returns it |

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

The length of the track; `0`, labelled `LIVE`, for a live stream

#### Defined in

[lib/queue/Track.ts:15](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L15)

___

### encoded

• **encoded**: `string`

The base64 data that Lavalink plays the track from

#### Defined in

[lib/queue/Track.ts:27](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L27)

___

### identifier

• `Readonly` **identifier**: `string`

The identifier of the track at its source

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

Whether the track is a live stream

#### Defined in

[lib/queue/Track.ts:20](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L20)

___

### metadata

• `Optional` **metadata**: [`Metadata`](../types/LavaShark.types.md#metadata)

The details of the `UnresolvedTrack` this track was resolved from

#### Defined in

[lib/queue/Track.ts:29](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L29)

___

### position

• `Optional` **position**: `number`

The position the track was loaded with, in milliseconds

#### Defined in

[lib/queue/Track.ts:25](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L25)

___

### requester

• **requester**: `User` \| ``null``

Who asked for the track, set by `Player.addTracks`

#### Defined in

[lib/queue/Track.ts:23](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L23)

___

### source

• `Readonly` **source**: `string`

The source manager of Lavalink that loaded the track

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

The artwork of the track, or `null` when its source has none

#### Returns

`string` \| ``null``

#### Defined in

[lib/queue/Track.ts:55](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L55)

## Methods

### setRequester

▸ **setRequester**(`requester`): `void`

Sets who asked for the track

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `requester` | `User` \| ``null`` | - |

#### Returns

`void`

#### Defined in

[lib/queue/Track.ts:66](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Track.ts#L66)
