# @types/Node.TrackExceptionEvent

[@types/Node.types](../Node.types.md).TrackExceptionEvent

Lavalink node incoming payloads

## Hierarchy

- [`PlayerEventPayload`](Node.types.PlayerEventPayload.md)

  ↳ **`TrackExceptionEvent`**

## Table of contents

### Properties

- [exception](Node.types.TrackExceptionEvent.md#exception)
- [guildId](Node.types.TrackExceptionEvent.md#guildid)
- [op](Node.types.TrackExceptionEvent.md#op)
- [track](Node.types.TrackExceptionEvent.md#track)
- [type](Node.types.TrackExceptionEvent.md#type)

## Properties

### exception

• **exception**: [`LoadException`](../REST.types.md#loadexception)

#### Defined in

[@types/Node.types.ts:138](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L138)

___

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

### track

• **track**: [`ITrack`](Track.types.ITrack.md)

#### Defined in

[@types/Node.types.ts:137](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L137)

___

### type

• **type**: ``"TrackExceptionEvent"``

#### Overrides

`PlayerEventPayload.type`

#### Defined in

[@types/Node.types.ts:136](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L136)
