# @types/REST

## Table of contents

### Type Aliases

- [LavalinkRESTError](REST.types.md#lavalinkresterror)
- [LoadException](REST.types.md#loadexception)
- [LoadResultBase](REST.types.md#loadresultbase)
- [LoadTracksResult](REST.types.md#loadtracksresult)
- [PlaylistData](REST.types.md#playlistdata)
- [PlaylistLoadResult](REST.types.md#playlistloadresult)
- [RequestOptions](REST.types.md#requestoptions)
- [SearchResult](REST.types.md#searchresult)
- [UpdatePlayerOptions](REST.types.md#updateplayeroptions)

## Type Aliases

### LavalinkRESTError

Ƭ **LavalinkRESTError**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `error` | `string` |
| `message` | `string` |
| `path` | `string` |
| `status` | `number` |
| `timestamp` | `number` |
| `trace?` | `string` |

#### Defined in

[@types/REST.types.ts:27](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/REST.types.ts#L27)

___

### LoadException

Ƭ **LoadException**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `message` | `string` |
| `severity` | ``"COMMON"`` \| ``"SUSPIOUS"`` \| ``"FAULT"`` |

#### Defined in

[@types/REST.types.ts:44](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/REST.types.ts#L44)

___

### LoadResultBase

Ƭ **LoadResultBase**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `exception?` | [`LoadException`](REST.types.md#loadexception) |
| `loadType` | ``"track"`` \| ``"playlist"`` \| ``"search"`` \| ``"empty"`` \| ``"error"`` |
| `playlistInfo?` | [`PlaylistInfo`](Track.types.md#playlistinfo) |

#### Defined in

[@types/REST.types.ts:49](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/REST.types.ts#L49)

___

### LoadTracksResult

Ƭ **LoadTracksResult**: [`LoadResultBase`](REST.types.md#loadresultbase) & \{ `data`: [`ITrack`](interfaces/Track.types.ITrack.md)[] \}

#### Defined in

[@types/REST.types.ts:55](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/REST.types.ts#L55)

___

### PlaylistData

Ƭ **PlaylistData**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `info` | [`PlaylistInfo`](Track.types.md#playlistinfo) |
| `pluginInfo` | `object` |
| `tracks` | [`ITrack`](interfaces/Track.types.ITrack.md)[] |

#### Defined in

[@types/REST.types.ts:59](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/REST.types.ts#L59)

___

### PlaylistLoadResult

Ƭ **PlaylistLoadResult**: `Omit`\<[`LoadResultBase`](REST.types.md#loadresultbase), ``"loadType"``\> & \{ `data`: [`PlaylistData`](REST.types.md#playlistdata) ; `loadType`: ``"playlist"`` \}

#### Defined in

[@types/REST.types.ts:65](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/REST.types.ts#L65)

___

### RequestOptions

Ƭ **RequestOptions**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `headers?` | `Record`\<`string`, `string`\> |
| `json?` | `unknown` |
| `method` | `Dispatcher.HttpMethod` |
| `path` | `string` |

#### Defined in

[@types/REST.types.ts:36](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/REST.types.ts#L36)

___

### SearchResult

Ƭ **SearchResult**: [`LoadResultBase`](REST.types.md#loadresultbase) & \{ `tracks`: ([`Track`](../classes/Track.md) \| `UnresolvedTrack`)[] \}

#### Defined in

[@types/REST.types.ts:70](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/REST.types.ts#L70)

___

### UpdatePlayerOptions

Ƭ **UpdatePlayerOptions**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `endTime?` | `number` |
| `filters?` | [`FilterPayload`](Filter.types.md#filterpayload) |
| `noReplace?` | `boolean` |
| `paused?` | `boolean` |
| `position?` | `number` |
| `track?` | \{ `encoded?`: `string` \| ``null`` ; `identifier?`: `string` \} |
| `track.encoded?` | `string` \| ``null`` |
| `track.identifier?` | `string` |
| `voice?` | \{ `channelId?`: `string` ; `endpoint`: `string` ; `sessionId`: `string` ; `token`: `string` \} |
| `voice.channelId?` | `string` |
| `voice.endpoint` | `string` |
| `voice.sessionId` | `string` |
| `voice.token` | `string` |
| `volume?` | `number` |

#### Defined in

[@types/REST.types.ts:8](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/REST.types.ts#L8)
