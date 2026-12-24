# Node

## Table of contents

### Constructors

- [constructor](Node.md#constructor)

### Properties

- [options](Node.md#options)
- [rest](Node.md#rest)
- [retryAttempts](Node.md#retryattempts)
- [state](Node.md#state)
- [stats](Node.md#stats)
- [version](Node.md#version)

### Accessors

- [identifier](Node.md#identifier)
- [totalPenalties](Node.md#totalpenalties)

### Methods

- [connect](Node.md#connect)
- [disconnect](Node.md#disconnect)
- [getInfo](Node.md#getinfo)
- [getPing](Node.md#getping)
- [getRoutePlannerStatus](Node.md#getrouteplannerstatus)
- [getStats](Node.md#getstats)
- [getVersion](Node.md#getversion)
- [reconnect](Node.md#reconnect)
- [unmarkAllFailedAddress](Node.md#unmarkallfailedaddress)
- [unmarkFailedAddress](Node.md#unmarkfailedaddress)
- [updateNodeSession](Node.md#updatenodesession)
- [updateStats](Node.md#updatestats)
- [checkOptions](Node.md#checkoptions)

## Constructors

### constructor

• **new Node**(`lavashark`, `options`): [`Node`](Node.md)

Create a new Node instance

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `lavashark` | [`LavaShark`](LavaShark.md) | The LavaShark instance |
| `options` | [`NodeOptions`](../types/Node.types.md#nodeoptions) | The node options |

#### Defined in

[lib/Node.ts:130](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L130)

## Properties

### options

• `Readonly` **options**: [`NodeOptions`](../types/Node.types.md#nodeoptions)

The options the node was created with, with their defaults filled in

#### Defined in

[lib/Node.ts:45](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L45)

___

### rest

• **rest**: `RESTController`

The REST API of the node

#### Defined in

[lib/Node.ts:48](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L48)

___

### retryAttempts

• **retryAttempts**: `number`

The connection attempts made since the node was last connected

#### Defined in

[lib/Node.ts:50](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L50)

___

### state

• **state**: [`NodeState`](../types/enums/enums.NodeState.md)

The state of the WebSocket connection

#### Defined in

[lib/Node.ts:53](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L53)

___

### stats

• **stats**: [`NodeStats`](../types/Node.types.md#nodestats)

The latest statistics the node sent

#### Defined in

[lib/Node.ts:55](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L55)

___

### version

• `Optional` **version**: `string`

The Lavalink version, set by `getVersion()`

#### Defined in

[lib/Node.ts:43](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L43)

## Accessors

### identifier

• `get` **identifier**(): `string`

The `id` of the node, or its hostname when it has none

#### Returns

`string`

#### Defined in

[lib/Node.ts:172](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L172)

___

### totalPenalties

• `get` **totalPenalties**(): `number`

How loaded the node is, the lower the better; `Infinity` while it is not connected

#### Returns

`number`

#### Defined in

[lib/Node.ts:177](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L177)

## Methods

### connect

▸ **connect**(): `void`

Connect to node

#### Returns

`void`

#### Defined in

[lib/Node.ts:216](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L216)

___

### disconnect

▸ **disconnect**(`full?`): `void`

Disconnect from node, without reconnecting on its own

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `full?` | `boolean` | `false` | Fully disconnect the node. Removes it from the nodes list and stops the periodic reconnection |

#### Returns

`void`

#### Defined in

[lib/Node.ts:254](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L254)

___

### getInfo

▸ **getInfo**(): `Promise`\<[`Info`](../types/Node.types.md#info)\>

Get the Lavalink Node information

#### Returns

`Promise`\<[`Info`](../types/Node.types.md#info)\>

#### Defined in

[lib/Node.ts:322](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L322)

___

### getPing

▸ **getPing**(`timeout?`): `Promise`\<`number`\>

Get the ping for the node. A node that does not answer in time stays connected, it is the heartbeat of the WebSocket that drops a dead connection.

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `timeout?` | `number` | `PING_TIMEOUT` | Timeout value in milliseconds |

#### Returns

`Promise`\<`number`\>

- Node latency in milliseconds, or -1 if it did not answer

#### Defined in

[lib/Node.ts:343](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L343)

___

### getRoutePlannerStatus

▸ **getRoutePlannerStatus**(): `Promise`\<[`RoutePlannerStatus`](../types/Node.types.md#routeplannerstatus)\>

Gets the route planner status

#### Returns

`Promise`\<[`RoutePlannerStatus`](../types/Node.types.md#routeplannerstatus)\>

#### Defined in

[lib/Node.ts:360](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L360)

___

### getStats

▸ **getStats**(`timeout?`): `Promise`\<[`NodeStats`](../types/Node.types.md#nodestats)\>

Get the Lavalink Node stats

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `timeout?` | `number` | Timeout value in milliseconds |

#### Returns

`Promise`\<[`NodeStats`](../types/Node.types.md#nodestats)\>

#### Defined in

[lib/Node.ts:331](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L331)

___

### getVersion

▸ **getVersion**(): `Promise`\<`string`\>

Get the Lavalink Node version

#### Returns

`Promise`\<`string`\>

#### Defined in

[lib/Node.ts:312](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L312)

___

### reconnect

▸ **reconnect**(): `Promise`\<`boolean`\>

Reconnects the node

#### Returns

`Promise`\<`boolean`\>

Whether the node is connected afterwards

#### Defined in

[lib/Node.ts:266](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L266)

___

### unmarkAllFailedAddress

▸ **unmarkAllFailedAddress**(): `Promise`\<`void`\>

Unmarks all failed address

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Node.ts:375](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L375)

___

### unmarkFailedAddress

▸ **unmarkFailedAddress**(`address`): `Promise`\<`void`\>

Unmarks a failed address

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `address` | `string` | The address to unmark |

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Node.ts:368](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L368)

___

### updateNodeSession

▸ **updateNodeSession**(): `Promise`\<`boolean`\>

Tells Lavalink to keep the session, and its players, for `resumeTimeout` seconds after a disconnect

#### Returns

`Promise`\<`boolean`\>

Whether Lavalink accepted it

#### Defined in

[lib/Node.ts:279](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L279)

___

### updateStats

▸ **updateStats**(`timeout?`): `Promise`\<`void`\>

Update node stats

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `timeout?` | `number` | `PING_TIMEOUT` | Timeout value in milliseconds |

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Node.ts:383](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L383)

___

### checkOptions

▸ `Static` **checkOptions**(`options`): `void`

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`NodeOptions`](../types/Node.types.md#nodeoptions) | - |

#### Returns

`void`

#### Defined in

[lib/Node.ts:69](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L69)
