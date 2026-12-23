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

[@types/Node.types.ts:110](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L110)

___

### op

• **op**: ``"event"``

#### Inherited from

`PlayerEventPayload.op`

#### Defined in

[@types/Node.types.ts:108](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L108)

___

### reason

• **reason**: [`TrackEndReason`](../Node.types.md#trackendreason)

#### Defined in

[@types/Node.types.ts:124](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L124)

___

### track

• **track**: `string` \| [`ITrack`](Track.types.ITrack.md)

#### Defined in

[@types/Node.types.ts:123](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L123)

___

### type

• **type**: ``"TrackEndEvent"``

#### Overrides

`PlayerEventPayload.type`

#### Defined in

[@types/Node.types.ts:122](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L122)
