# LavaShark

## Table of contents

### Constructors

- [constructor](LavaShark.md#constructor)

### Properties

- [clientId](LavaShark.md#clientid)
- [nodes](LavaShark.md#nodes)
- [players](LavaShark.md#players)
- [sendWS](LavaShark.md#sendws)
- [unresolvedSearchSource](LavaShark.md#unresolvedsearchsource)
- [useISRC](LavaShark.md#useisrc)

### Methods

- [addExternalSource](LavaShark.md#addexternalsource)
- [bestNode](LavaShark.md#bestnode)
- [createPlayer](LavaShark.md#createplayer)
- [decodeTrack](LavaShark.md#decodetrack)
- [decodeTracks](LavaShark.md#decodetracks)
- [emit](LavaShark.md#emit)
- [getPlayer](LavaShark.md#getplayer)
- [handleVoiceUpdate](LavaShark.md#handlevoiceupdate)
- [nodePing](LavaShark.md#nodeping)
- [nodesPing](LavaShark.md#nodesping)
- [on](LavaShark.md#on)
- [once](LavaShark.md#once)
- [reportFailure](LavaShark.md#reportfailure)
- [search](LavaShark.md#search)
- [shutdown](LavaShark.md#shutdown)
- [start](LavaShark.md#start)
- [stopCheckNodeState](LavaShark.md#stopchecknodestate)
- [checkOptions](LavaShark.md#checkoptions)

## Constructors

### constructor

• **new LavaShark**(`options`): [`LavaShark`](LavaShark.md)

Create a new LavaShark instance

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`LavaSharkOptions`](../types/LavaShark.types.md#lavasharkoptions) | The LavaShark options |

#### Overrides

`EventEmitter.constructor`

#### Defined in

[lib/LavaShark.ts:128](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L128)

## Properties

### clientId

• **clientId**: `string`

#### Defined in

[lib/LavaShark.ts:39](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L39)

___

### nodes

• **nodes**: [`Node`](Node.md)[]

#### Defined in

[lib/LavaShark.ts:40](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L40)

___

### players

• **players**: `Map`\<`string`, [`Player`](Player.md)\>

#### Defined in

[lib/LavaShark.ts:41](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L41)

___

### sendWS

• `Readonly` **sendWS**: (`guildId`: `string`, `payload`: [`OutgoingDiscordPayload`](../types/LavaShark.types.md#outgoingdiscordpayload)) => `void`

**`Example`**

```ts
sendWS: (guildId, payload) => {
    client.guilds.cache.get(guildId)?.shard.send(payload); 
}
```

#### Defined in

[lib/LavaShark.ts:63](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L63)

___

### unresolvedSearchSource

• `Readonly` **unresolvedSearchSource**: [`SEARCH_SOURCE`](../types/LavaShark.types.md#search_source)

#### Defined in

[lib/LavaShark.ts:49](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L49)

___

### useISRC

• `Readonly` **useISRC**: `boolean`

#### Defined in

[lib/LavaShark.ts:50](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L50)

## Methods

### addExternalSource

▸ **addExternalSource**(`extSource`): `void`

Adds an external source that produces a SearchResult with UnresolvedTracks

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `extSource` | [`AbstractExternalSource`](AbstractExternalSource.md) | The external source |

#### Returns

`void`

#### Defined in

[lib/LavaShark.ts:213](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L213)

___

### bestNode

▸ **bestNode**(): `Promise`\<[`Node`](Node.md)\>

Get the best available node: the least loaded connected one that answers. The choice is kept for 30 seconds while that node stays connected.

#### Returns

`Promise`\<[`Node`](Node.md)\>

**`Throws`**

If no node is connected

#### Defined in

[lib/LavaShark.ts:176](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L176)

___

### createPlayer

▸ **createPlayer**(`options`): [`Player`](Player.md)

Creates a new player or returns an existing one

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`PlayerOptions`](../types/Player.types.md#playeroptions) | The player options |

#### Returns

[`Player`](Player.md)

#### Defined in

[lib/LavaShark.ts:292](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L292)

___

### decodeTrack

▸ **decodeTrack**(`encoded`): `Promise`\<[`Track`](Track.md)\>

Decodes a track by its base64 string

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `encoded` | `string` | The base64 encoded track |

#### Returns

`Promise`\<[`Track`](Track.md)\>

#### Defined in

[lib/LavaShark.ts:226](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L226)

___

### decodeTracks

▸ **decodeTracks**(`encodedTracks`): `Promise`\<[`Track`](Track.md)[]\>

Decodes multiple tracks by their base64 string

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `encodedTracks` | `string`[] | The base64 encoded tracks |

#### Returns

`Promise`\<[`Track`](Track.md)[]\>

#### Defined in

[lib/LavaShark.ts:237](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L237)

___

### emit

▸ **emit**\<`EventName`\>(`event`, `...args`): `boolean`

#### Type parameters

| Name | Type |
| :------ | :------ |
| `EventName` | extends keyof [`LavaSharkEvents`](../types/LavaShark.types.md#lavasharkevents) |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `event` | `EventName` | - |
| `...args` | `Parameters`\<[`LavaSharkEvents`](../types/LavaShark.types.md#lavasharkevents)[`EventName`]\> | - |

#### Returns

`boolean`

#### Overrides

`EventEmitter.emit`

#### Defined in

[lib/LavaShark.ts:157](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L157)

___

### getPlayer

▸ **getPlayer**(`guildId`): [`Player`](Player.md) \| ``null``

Retrieve an existing player using the guild id

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `guildId` | `string` | The guild id that player belongs to |

#### Returns

[`Player`](Player.md) \| ``null``

#### Defined in

[lib/LavaShark.ts:310](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L310)

___

### handleVoiceUpdate

▸ **handleVoiceUpdate**(`payload`): `void`

Handles voice state & voice server update packets

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `payload` | [`IncomingDiscordPayload`](../types/LavaShark.types.md#incomingdiscordpayload) | The voice packet |

#### Returns

`void`

#### Defined in

[lib/LavaShark.ts:440](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L440)

___

### nodePing

▸ **nodePing**(`node`, `timeout?`): `Promise`\<`number`\>

Get the ping for a single node

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `node` | [`Node`](Node.md) | The node to ping |
| `timeout?` | `number` | Timeout value in milliseconds |

#### Returns

`Promise`\<`number`\>

- Node latency, in milliseconds

#### Defined in

[lib/LavaShark.ts:499](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L499)

___

### nodesPing

▸ **nodesPing**(`timeout?`): `Promise`\<`number`[]\>

Get the ping for all nodes

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `timeout?` | `number` | Timeout value in milliseconds |

#### Returns

`Promise`\<`number`[]\>

- All node latency, in milliseconds

#### Defined in

[lib/LavaShark.ts:512](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L512)

___

### on

▸ **on**\<`EventName`\>(`event`, `listener`): `this`

#### Type parameters

| Name | Type |
| :------ | :------ |
| `EventName` | extends keyof [`LavaSharkEvents`](../types/LavaShark.types.md#lavasharkevents) |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `event` | `EventName` | - |
| `listener` | [`LavaSharkEvents`](../types/LavaShark.types.md#lavasharkevents)[`EventName`] | The callback function |

#### Returns

`this`

#### Overrides

`EventEmitter.on`

#### Defined in

[lib/LavaShark.ts:161](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L161)

___

### once

▸ **once**\<`EventName`\>(`event`, `listener`): `this`

#### Type parameters

| Name | Type |
| :------ | :------ |
| `EventName` | extends keyof [`LavaSharkEvents`](../types/LavaShark.types.md#lavasharkevents) |

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `event` | `EventName` | - |
| `listener` | [`LavaSharkEvents`](../types/LavaShark.types.md#lavasharkevents)[`EventName`] | The callback function |

#### Returns

`this`

#### Overrides

`EventEmitter.once`

#### Defined in

[lib/LavaShark.ts:165](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L165)

___

### reportFailure

▸ **reportFailure**(`node`, `message`, `error`): `void`

Reports a failure of a call that promises never to reject

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `node` | [`Node`](Node.md) | - |
| `message` | `string` | - |
| `error` | `unknown` | - |

#### Returns

`void`

#### Defined in

[lib/LavaShark.ts:428](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L428)

___

### search

▸ **search**(`query`, `source?`): `Promise`\<[`SearchResult`](../types/REST.types.md#searchresult)\>

Search by song name or use music URL

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `query` | `string` | Words to search for, a URL, or an identifier that starts with `ytsearch:` or `ytmsearch:` |
| `source?` | [`SEARCH_SOURCE`](../types/LavaShark.types.md#search_source) | Where words are searched |

#### Returns

`Promise`\<[`SearchResult`](../types/REST.types.md#searchresult)\>

#### Defined in

[lib/LavaShark.ts:324](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L324)

___

### shutdown

▸ **shutdown**(): `Promise`\<`void`\>

Ends everything this client runs: destroys the players, gives up the sessions of the nodes, disconnects them and stops the periodic check. Call it while the Discord gateway is still open, so that the players can leave their voice channels. `start()` connects again.

#### Returns

`Promise`\<`void`\>

Never rejects, what fails is reported with `error`

#### Defined in

[lib/LavaShark.ts:405](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L405)

___

### start

▸ **start**(`clientId`): `void`

Connects to all lavalink nodes

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `clientId` | `string` | The client id (BOT) |

#### Returns

`void`

#### Defined in

[lib/LavaShark.ts:384](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L384)

___

### stopCheckNodeState

▸ **stopCheckNodeState**(`nodeIdentifier`): `void`

Stop the reconnection check of the node

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `nodeIdentifier` | `string` | The identifier of the node |

#### Returns

`void`

#### Defined in

[lib/LavaShark.ts:271](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L271)

___

### checkOptions

▸ `Static` **checkOptions**(`options`): `void`

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`LavaSharkOptions`](../types/LavaShark.types.md#lavasharkoptions) | - |

#### Returns

`void`

#### Defined in

[lib/LavaShark.ts:65](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L65)
