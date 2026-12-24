# @types/REST

## Table of contents

### Type Aliases

- [LavalinkRESTError](REST.types.md#lavalinkresterror)
- [LoadException](REST.types.md#loadexception)
- [LoadTracksResult](REST.types.md#loadtracksresult)
- [PlaylistData](REST.types.md#playlistdata)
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

[@types/REST.types.ts:27](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/REST.types.ts#L27)

___

### LoadException

Ƭ **LoadException**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `cause` | `string` |
| `message` | `string` \| ``null`` |
| `severity` | ``"common"`` \| ``"suspicious"`` \| ``"fault"`` |

#### Defined in

[@types/REST.types.ts:46](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/REST.types.ts#L46)

___

### LoadTracksResult

Ƭ **LoadTracksResult**: \{ `data`: [`ITrack`](interfaces/Track.types.ITrack.md) ; `loadType`: ``"track"`` \} \| \{ `data`: [`PlaylistData`](REST.types.md#playlistdata) ; `loadType`: ``"playlist"`` \} \| \{ `data`: [`ITrack`](interfaces/Track.types.ITrack.md)[] ; `loadType`: ``"search"`` \} \| \{ `data`: `Record`\<`string`, `never`\> ; `loadType`: ``"empty"`` \} \| \{ `data`: [`LoadException`](REST.types.md#loadexception) ; `loadType`: ``"error"`` \}

The answer of Lavalink to a track lookup, whose `data` depends on `loadType`

#### Defined in

[@types/REST.types.ts:59](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/REST.types.ts#L59)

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

[@types/REST.types.ts:52](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/REST.types.ts#L52)

___

### RequestOptions

Ƭ **RequestOptions**: `Object`

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `headers?` | `Record`\<`string`, `string`\> | - |
| `json?` | `unknown` | - |
| `method` | `Dispatcher.HttpMethod` | - |
| `path` | `string` | - |
| `timeout?` | `number` | How long the node may take to answer, in milliseconds (default: 30s) |

#### Defined in

[@types/REST.types.ts:36](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/REST.types.ts#L36)

___

### SearchResult

Ƭ **SearchResult**: `Object`

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `exception?` | [`LoadException`](REST.types.md#loadexception) | Set for `error` |
| `loadType` | [`LoadTracksResult`](REST.types.md#loadtracksresult)[``"loadType"``] | - |
| `playlistInfo?` | [`PlaylistInfo`](Track.types.md#playlistinfo) | Set for `playlist` |
| `tracks` | ([`Track`](../classes/Track.md) \| `UnresolvedTrack`)[] | Empty for `empty` and `error` |

#### Defined in

[@types/REST.types.ts:66](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/REST.types.ts#L66)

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

[@types/REST.types.ts:8](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/REST.types.ts#L8)
