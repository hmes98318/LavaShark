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

創建一個 LavaShark 實例

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`LavaSharkOptions`](../types/LavaShark.types.md#lavasharkoptions) | LavaShark 選項 |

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

添加一個外部來源，生成帶有 UnresolvedTracks 的 SearchResult

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `extSource` | [`AbstractExternalSource`](AbstractExternalSource.md) | 外部來源 |

#### Returns

`void`

#### Defined in

[lib/LavaShark.ts:213](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L213)

___

### bestNode

▸ **bestNode**(): `Promise`\<[`Node`](Node.md)\>

取得最佳可用節點：已連線、有回應且負載最低的節點。只要該節點維持連線，這個選擇會保留 30 秒。

#### Returns

`Promise`\<[`Node`](Node.md)\>

**`Throws`**

沒有已連線的節點時

#### Defined in

[lib/LavaShark.ts:176](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L176)

___

### createPlayer

▸ **createPlayer**(`options`): [`Player`](Player.md)

創建一個新的 Player 或返回一個現有的 Player

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `options` | [`PlayerOptions`](../types/Player.types.md#playeroptions) | Player 選項 |

#### Returns

[`Player`](Player.md)

#### Defined in

[lib/LavaShark.ts:292](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L292)

___

### decodeTrack

▸ **decodeTrack**(`encoded`): `Promise`\<[`Track`](Track.md)\>

解碼以 base64 字串表示的音軌

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `encoded` | `string` | 該音軌的 base64 編碼 |

#### Returns

`Promise`\<[`Track`](Track.md)\>

#### Defined in

[lib/LavaShark.ts:226](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L226)

___

### decodeTracks

▸ **decodeTracks**(`encodedTracks`): `Promise`\<[`Track`](Track.md)[]\>

解碼多個音軌的 base64 字串

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `encodedTracks` | `string`[] | 音軌的 base64 編碼陣列 |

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

使用 guild ID 檢索現有的 Player

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `guildId` | `string` | 該 Player 所屬的 guild ID |

#### Returns

[`Player`](Player.md) \| ``null``

#### Defined in

[lib/LavaShark.ts:310](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L310)

___

### handleVoiceUpdate

▸ **handleVoiceUpdate**(`payload`): `void`

處理 voice state 與 voice server update 數據包

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `payload` | [`IncomingDiscordPayload`](../types/LavaShark.types.md#incomingdiscordpayload) | 語音數據包 |

#### Returns

`void`

#### Defined in

[lib/LavaShark.ts:440](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L440)

___

### nodePing

▸ **nodePing**(`node`, `timeout?`): `Promise`\<`number`\>

獲取單個節點的 ping 值

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `node` | [`Node`](Node.md) | 要 ping 的節點 |
| `timeout?` | `number` | 超時值，以毫秒為單位 |

#### Returns

`Promise`\<`number`\>

- 節點的延遲，以毫秒為單位

#### Defined in

[lib/LavaShark.ts:499](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L499)

___

### nodesPing

▸ **nodesPing**(`timeout?`): `Promise`\<`number`[]\>

獲取所有節點的 ping 值

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `timeout?` | `number` | 超時值，以毫秒為單位 |

#### Returns

`Promise`\<`number`[]\>

- 所有節點的延遲，以毫秒為單位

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
| `listener` | [`LavaSharkEvents`](../types/LavaShark.types.md#lavasharkevents)[`EventName`] | 回呼函式 |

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
| `listener` | [`LavaSharkEvents`](../types/LavaShark.types.md#lavasharkevents)[`EventName`] | 回呼函式 |

#### Returns

`this`

#### Overrides

`EventEmitter.once`

#### Defined in

[lib/LavaShark.ts:165](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L165)

___

### reportFailure

▸ **reportFailure**(`node`, `message`, `error`): `void`

回報保證不會 reject 的呼叫所發生的失敗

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

通過歌曲名稱進行搜索或使用歌曲連結

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `query` | `string` | 要搜尋的關鍵字、網址，或以 `ytsearch:`、`ytmsearch:` 開頭的識別字串 |
| `source?` | [`SEARCH_SOURCE`](../types/LavaShark.types.md#search_source) | 關鍵字的搜尋來源 |

#### Returns

`Promise`\<[`SearchResult`](../types/REST.types.md#searchresult)\>

#### Defined in

[lib/LavaShark.ts:324](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L324)

___

### shutdown

▸ **shutdown**(): `Promise`\<`void`\>

結束這個 client 執行中的一切：摧毀 Player、放棄節點的 session、中斷節點連線並停止定期檢查。請在 Discord gateway 仍連線時呼叫，Player 才能離開語音頻道。`start()` 可以重新連線。

#### Returns

`Promise`\<`void`\>

不會 reject，失敗的部分以 `error` 事件回報

#### Defined in

[lib/LavaShark.ts:405](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L405)

___

### start

▸ **start**(`clientId`): `void`

連接到所有 Lavalink 節點

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `clientId` | `string` | 客戶端 ID（機器人） |

#### Returns

`void`

#### Defined in

[lib/LavaShark.ts:384](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/LavaShark.ts#L384)

___

### stopCheckNodeState

▸ **stopCheckNodeState**(`nodeIdentifier`): `void`

停止節點的自動重連檢查

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `nodeIdentifier` | `string` | 節點的識別名稱 |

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
