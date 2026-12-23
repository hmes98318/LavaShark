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

[@types/Node.types.ts:110](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L110)

___

### op

• **op**: ``"event"``

#### Inherited from

`PlayerEventPayload.op`

#### Defined in

[@types/Node.types.ts:108](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L108)

___

### track

• **track**: `string` \| [`ITrack`](Track.types.ITrack.md)

#### Defined in

[@types/Node.types.ts:115](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L115)

___

### type

• **type**: ``"TrackStartEvent"``

#### Overrides

`PlayerEventPayload.type`

#### Defined in

[@types/Node.types.ts:114](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L114)
