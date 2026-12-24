# RESTError

An error status that Lavalink answered a REST request with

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
| `status` | `number` | The HTTP status code |
| `path` | `string` | The requested path |
| `detail?` | `string` | What Lavalink said went wrong |

#### Overrides

`Error.constructor`

#### Defined in

[lib/rest/RESTError.ts:8](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/rest/RESTError.ts#L8)

## Properties

### path

• `Readonly` **path**: `string`

The requested path

#### Defined in

[lib/rest/RESTError.ts:10](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/rest/RESTError.ts#L10)

___

### status

• `Readonly` **status**: `number`

The HTTP status code

#### Defined in

[lib/rest/RESTError.ts:9](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/rest/RESTError.ts#L9)

## Accessors

### isRefusal

• `get` **isRefusal**(): `boolean`

Whether the request itself was refused: a track Lavalink cannot read or play. Other statuses are about the session or the node, so the same request can succeed later.

#### Returns

`boolean`

#### Defined in

[lib/rest/RESTError.ts:21](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/rest/RESTError.ts#L21)
