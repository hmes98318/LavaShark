# @types/Node.TrackStuckEvent

[@types/Node.types](../Node.types.md).TrackStuckEvent

Lavalink node incoming payloads

## Hierarchy

- [`PlayerEventPayload`](Node.types.PlayerEventPayload.md)

  ↳ **`TrackStuckEvent`**

## Table of contents

### Properties

- [guildId](Node.types.TrackStuckEvent.md#guildid)
- [op](Node.types.TrackStuckEvent.md#op)
- [thresholdMs](Node.types.TrackStuckEvent.md#thresholdms)
- [track](Node.types.TrackStuckEvent.md#track)
- [type](Node.types.TrackStuckEvent.md#type)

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

### thresholdMs

• **thresholdMs**: `number`

#### Defined in

[@types/Node.types.ts:144](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L144)

___

### track

• **track**: `string` \| [`ITrack`](Track.types.ITrack.md)

#### Defined in

[@types/Node.types.ts:143](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L143)

___

### type

• **type**: ``"TrackStuckEvent"``

#### Overrides

`PlayerEventPayload.type`

#### Defined in

[@types/Node.types.ts:142](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L142)
