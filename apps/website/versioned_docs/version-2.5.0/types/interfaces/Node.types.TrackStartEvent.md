# @types/Node.TrackStartEvent

[@types/Node.types](../Node.types.md).TrackStartEvent

Lavalink node incoming payloads

## Hierarchy

- [`PlayerEventPayload`](Node.types.PlayerEventPayload.md)

  ↳ **`TrackStartEvent`**

## Table of contents

### Properties

- [guildId](Node.types.TrackStartEvent.md#guildid)
- [op](Node.types.TrackStartEvent.md#op)
- [track](Node.types.TrackStartEvent.md#track)
- [type](Node.types.TrackStartEvent.md#type)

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

### track

• **track**: `string` \| [`ITrack`](Track.types.ITrack.md)

#### Defined in

[@types/Node.types.ts:123](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L123)

___

### type

• **type**: ``"TrackStartEvent"``

#### Overrides

`PlayerEventPayload.type`

#### Defined in

[@types/Node.types.ts:122](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L122)
