# AbstractExternalSource

## Table of contents

### Constructors

- [constructor](AbstractExternalSource.md#constructor)

### Methods

- [loadItem](AbstractExternalSource.md#loaditem)

## Constructors

### constructor

• **new AbstractExternalSource**(`lavashark`): [`AbstractExternalSource`](AbstractExternalSource.md)

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `lavashark` | [`LavaShark`](LavaShark.md) | - |

#### Defined in

[lib/sources/AbstractExternalSource.ts:9](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/sources/AbstractExternalSource.ts#L9)

## Methods

### loadItem

▸ **loadItem**(`query`): `Promise`\<[`SearchResult`](../types/REST.types.md#searchresult) \| ``null``\>

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `query` | `string` | - |

#### Returns

`Promise`\<[`SearchResult`](../types/REST.types.md#searchresult) \| ``null``\>

#### Defined in

[lib/sources/AbstractExternalSource.ts:13](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/sources/AbstractExternalSource.ts#L13)
