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

• **exception**: [`LoadException`](../REST.types.md#loadexception) & \{ `cause`: `string` \}

#### Defined in

[@types/Node.types.ts:130](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L130)

___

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

[@types/Node.types.ts:129](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L129)

___

### type

• **type**: ``"TrackExceptionEvent"``

#### Overrides

`PlayerEventPayload.type`

#### Defined in

[@types/Node.types.ts:128](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L128)
