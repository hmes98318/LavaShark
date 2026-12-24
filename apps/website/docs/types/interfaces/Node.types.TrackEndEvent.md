# @types/Node.TrackEndEvent

[@types/Node.types](../Node.types.md).TrackEndEvent

Lavalink node incoming payloads

## Hierarchy

- [`PlayerEventPayload`](Node.types.PlayerEventPayload.md)

  ↳ **`TrackEndEvent`**

## Table of contents

### Properties

- [guildId](Node.types.TrackEndEvent.md#guildid)
- [op](Node.types.TrackEndEvent.md#op)
- [reason](Node.types.TrackEndEvent.md#reason)
- [track](Node.types.TrackEndEvent.md#track)
- [type](Node.types.TrackEndEvent.md#type)

## Properties

### guildId

• **guildId**: `string`

#### Inherited from

`PlayerEventPayload.guildId`

#### Defined in

[@types/Node.types.ts:118](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L118)

___

### op

• **op**: ``"event"``

#### Inherited from

`PlayerEventPayload.op`

#### Defined in

[@types/Node.types.ts:116](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L116)

___

### reason

• **reason**: [`TrackEndReason`](../Node.types.md#trackendreason)

#### Defined in

[@types/Node.types.ts:132](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L132)

___

### track

• **track**: `string` \| [`ITrack`](Track.types.ITrack.md)

#### Defined in

[@types/Node.types.ts:131](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L131)

___

### type

• **type**: ``"TrackEndEvent"``

#### Overrides

`PlayerEventPayload.type`

#### Defined in

[@types/Node.types.ts:130](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L130)
