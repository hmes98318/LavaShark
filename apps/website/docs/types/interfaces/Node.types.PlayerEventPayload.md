# @types/Node.PlayerEventPayload

[@types/Node.types](../Node.types.md).PlayerEventPayload

Lavalink node incoming payloads

## Hierarchy

- **`PlayerEventPayload`**

  ↳ [`TrackStartEvent`](Node.types.TrackStartEvent.md)

  ↳ [`TrackEndEvent`](Node.types.TrackEndEvent.md)

  ↳ [`TrackExceptionEvent`](Node.types.TrackExceptionEvent.md)

  ↳ [`TrackStuckEvent`](Node.types.TrackStuckEvent.md)

  ↳ [`WebSocketClosedEvent`](Node.types.WebSocketClosedEvent.md)

## Table of contents

### Properties

- [guildId](Node.types.PlayerEventPayload.md#guildid)
- [op](Node.types.PlayerEventPayload.md#op)
- [type](Node.types.PlayerEventPayload.md#type)

## Properties

### guildId

• **guildId**: `string`

#### Defined in

[@types/Node.types.ts:110](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L110)

___

### op

• **op**: ``"event"``

#### Defined in

[@types/Node.types.ts:108](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L108)

___

### type

• **type**: ``"TrackStartEvent"`` \| ``"TrackEndEvent"`` \| ``"TrackExceptionEvent"`` \| ``"TrackStuckEvent"`` \| ``"WebSocketClosedEvent"``

#### Defined in

[@types/Node.types.ts:109](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Node.types.ts#L109)
