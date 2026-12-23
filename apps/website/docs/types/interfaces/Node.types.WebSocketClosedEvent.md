# @types/Node.WebSocketClosedEvent

[@types/Node.types](../Node.types.md).WebSocketClosedEvent

Lavalink node incoming payloads

## Hierarchy

- [`PlayerEventPayload`](Node.types.PlayerEventPayload.md)

  ↳ **`WebSocketClosedEvent`**

## Table of contents

### Properties

- [byRemote](Node.types.WebSocketClosedEvent.md#byremote)
- [code](Node.types.WebSocketClosedEvent.md#code)
- [guildId](Node.types.WebSocketClosedEvent.md#guildid)
- [op](Node.types.WebSocketClosedEvent.md#op)
- [reason](Node.types.WebSocketClosedEvent.md#reason)
- [type](Node.types.WebSocketClosedEvent.md#type)

## Properties

### byRemote

• **byRemote**: `boolean`

#### Defined in

[@types/Node.types.ts:144](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L144)

___

### code

• **code**: `number`

#### Defined in

[@types/Node.types.ts:142](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L142)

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

### reason

• **reason**: `string`

#### Defined in

[@types/Node.types.ts:143](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L143)

___

### type

• **type**: ``"TrackStartEvent"`` \| ``"TrackEndEvent"`` \| ``"TrackExceptionEvent"`` \| ``"TrackStuckEvent"`` \| ``"WebSocketClosedEvent"``

#### Inherited from

`PlayerEventPayload.type`

#### Defined in

[@types/Node.types.ts:109](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L109)
