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

創建一個 Node 實例

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `lavashark` | [`LavaShark`](LavaShark.md) | LavaShark 實例 |
| `options` | [`NodeOptions`](../types/Node.types.md#nodeoptions) | Node 選項 |

#### Defined in

[lib/Node.ts:130](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L130)

## Properties

### options

• `Readonly` **options**: [`NodeOptions`](../types/Node.types.md#nodeoptions)

建立節點時使用的選項，預設值已填入

#### Defined in

[lib/Node.ts:45](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L45)

___

### rest

• **rest**: `RESTController`

節點的 REST API

#### Defined in

[lib/Node.ts:48](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L48)

___

### retryAttempts

• **retryAttempts**: `number`

自節點上次連線成功後嘗試連線的次數

#### Defined in

[lib/Node.ts:50](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L50)

___

### state

• **state**: [`NodeState`](../types/enums/enums.NodeState.md)

WebSocket 連線的狀態

#### Defined in

[lib/Node.ts:53](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L53)

___

### stats

• **stats**: [`NodeStats`](../types/Node.types.md#nodestats)

節點最近一次傳來的統計訊息

#### Defined in

[lib/Node.ts:55](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L55)

___

### version

• `Optional` **version**: `string`

Lavalink 版本，由 `getVersion()` 設定

#### Defined in

[lib/Node.ts:43](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L43)

## Accessors

### identifier

• `get` **identifier**(): `string`

節點的 `id`，沒有設定時為 hostname

#### Returns

`string`

#### Defined in

[lib/Node.ts:172](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L172)

___

### totalPenalties

• `get` **totalPenalties**(): `number`

節點的負載，越低越好；未連線時為 `Infinity`

#### Returns

`number`

#### Defined in

[lib/Node.ts:177](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L177)

## Methods

### connect

▸ **connect**(): `void`

連接到節點

#### Returns

`void`

#### Defined in

[lib/Node.ts:216](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L216)

___

### disconnect

▸ **disconnect**(`full?`): `void`

與節點斷開連接，且不再自動重連

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `full?` | `boolean` | `false` | 完全斷開節點連接。將其從節點列表中移除，並停止定期重新連接 |

#### Returns

`void`

#### Defined in

[lib/Node.ts:254](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L254)

___

### getInfo

▸ **getInfo**(): `Promise`\<[`Info`](../types/Node.types.md#info)\>

獲取 Lavalink 節點資訊

#### Returns

`Promise`\<[`Info`](../types/Node.types.md#info)\>

#### Defined in

[lib/Node.ts:322](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L322)

___

### getPing

▸ **getPing**(`timeout?`): `Promise`\<`number`\>

獲取節點的 ping 值。沒有及時回應的節點仍維持連線，失效的連線由 WebSocket 的 heartbeat 中斷。

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `timeout?` | `number` | `PING_TIMEOUT` | 超時值，以毫秒為單位 |

#### Returns

`Promise`\<`number`\>

- 節點的延遲，以毫秒為單位；沒有回應時為 -1

#### Defined in

[lib/Node.ts:343](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L343)

___

### getRoutePlannerStatus

▸ **getRoutePlannerStatus**(): `Promise`\<[`RoutePlannerStatus`](../types/Node.types.md#routeplannerstatus)\>

獲取路徑規劃器狀態

#### Returns

`Promise`\<[`RoutePlannerStatus`](../types/Node.types.md#routeplannerstatus)\>

#### Defined in

[lib/Node.ts:360](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L360)

___

### getStats

▸ **getStats**(`timeout?`): `Promise`\<[`NodeStats`](../types/Node.types.md#nodestats)\>

獲取 Lavalink 節點統計訊息

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `timeout?` | `number` | 超時值，以毫秒為單位 |

#### Returns

`Promise`\<[`NodeStats`](../types/Node.types.md#nodestats)\>

#### Defined in

[lib/Node.ts:331](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L331)

___

### getVersion

▸ **getVersion**(): `Promise`\<`string`\>

獲取 Lavalink 節點版本

#### Returns

`Promise`\<`string`\>

#### Defined in

[lib/Node.ts:312](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L312)

___

### reconnect

▸ **reconnect**(): `Promise`\<`boolean`\>

重新連接節點

#### Returns

`Promise`\<`boolean`\>

之後節點是否已連線

#### Defined in

[lib/Node.ts:266](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L266)

___

### unmarkAllFailedAddress

▸ **unmarkAllFailedAddress**(): `Promise`\<`void`\>

取消所有失敗的地址標記

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Node.ts:375](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L375)

___

### unmarkFailedAddress

▸ **unmarkFailedAddress**(`address`): `Promise`\<`void`\>

取消一個失敗的地址標記

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `address` | `string` | 要取消標記的地址 |

#### Returns

`Promise`\<`void`\>

#### Defined in

[lib/Node.ts:368](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L368)

___

### updateNodeSession

▸ **updateNodeSession**(): `Promise`\<`boolean`\>

讓 Lavalink 在斷線後保留 session 和其中的 Player `resumeTimeout` 秒

#### Returns

`Promise`\<`boolean`\>

Lavalink 是否接受

#### Defined in

[lib/Node.ts:279](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/Node.ts#L279)

___

### updateStats

▸ **updateStats**(`timeout?`): `Promise`\<`void`\>

更新節點統計訊息

#### Parameters

| Name | Type | Default value | Description |
| :------ | :------ | :------ | :------ |
| `timeout?` | `number` | `PING_TIMEOUT` | 超時值，以毫秒為單位 |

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
