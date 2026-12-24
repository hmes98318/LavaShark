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

[@types/Node.types.ts:150](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L150)

___

### code

• **code**: `number`

#### Defined in

[@types/Node.types.ts:148](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L148)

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

### reason

• **reason**: `string`

#### Defined in

[@types/Node.types.ts:149](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L149)

___

### type

• **type**: ``"TrackStartEvent"`` \| ``"TrackEndEvent"`` \| ``"TrackExceptionEvent"`` \| ``"TrackStuckEvent"`` \| ``"WebSocketClosedEvent"``

#### Inherited from

`PlayerEventPayload.type`

#### Defined in

[@types/Node.types.ts:117](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L117)
