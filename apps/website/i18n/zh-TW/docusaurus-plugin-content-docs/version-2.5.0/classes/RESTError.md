# RESTError

Lavalink 以錯誤狀態回應 REST 請求時的錯誤

## Table of contents

### Constructors

- [constructor](RESTError.md#constructor)

### Properties

- [path](RESTError.md#path)
- [status](RESTError.md#status)

### Accessors

- [isRefusal](RESTError.md#isrefusal)

## Constructors

### constructor

• **new RESTError**(`status`, `path`, `detail?`): [`RESTError`](RESTError.md)

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `status` | `number` | HTTP 狀態碼 |
| `path` | `string` | 請求的路徑 |
| `detail?` | `string` | Lavalink 回報的錯誤說明 |

#### Overrides

`Error.constructor`

#### Defined in

[lib/rest/RESTError.ts:8](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/rest/RESTError.ts#L8)

## Properties

### path

• `Readonly` **path**: `string`

請求的路徑

#### Defined in

[lib/rest/RESTError.ts:10](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/rest/RESTError.ts#L10)

___

### status

• `Readonly` **status**: `number`

HTTP 狀態碼

#### Defined in

[lib/rest/RESTError.ts:9](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/rest/RESTError.ts#L9)

## Accessors

### isRefusal

• `get` **isRefusal**(): `boolean`

請求本身是否被拒絕：Lavalink 無法讀取或播放的歌曲。其他狀態與 session 或節點有關，相同的請求之後可能成功。

#### Returns

`boolean`

#### Defined in

[lib/rest/RESTError.ts:21](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/rest/RESTError.ts#L21)
