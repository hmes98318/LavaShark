# @types/LavaShark

## Table of contents

### Type Aliases

- [IncomingDiscordPayload](LavaShark.types.md#incomingdiscordpayload)
- [LavaSharkEvents](LavaShark.types.md#lavasharkevents)
- [LavaSharkOptions](LavaShark.types.md#lavasharkoptions)
- [Metadata](LavaShark.types.md#metadata)
- [OutgoingDiscordPayload](LavaShark.types.md#outgoingdiscordpayload)
- [SEARCH_SOURCE](LavaShark.types.md#search_source)
- [SpotifyConfig](LavaShark.types.md#spotifyconfig)
- [UNRESOLVED_SOURCES](LavaShark.types.md#unresolved_sources)
- [VoiceServerUpdateData](LavaShark.types.md#voiceserverupdatedata)
- [VoiceServerUpdatePayload](LavaShark.types.md#voiceserverupdatepayload)
- [VoiceStateUpdatePayload](LavaShark.types.md#voicestateupdatepayload)

## Type Aliases

### IncomingDiscordPayload

Ƭ **IncomingDiscordPayload**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `d?` | `unknown` |
| `op` | `number` |
| `s?` | `number` |
| `t?` | `string` |

#### Defined in

[@types/LavaShark.types.ts:10](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/LavaShark.types.ts#L10)

___

### LavaSharkEvents

Ƭ **LavaSharkEvents**: `Object`

LavaShark 事件

| Event | Listener parameters |
| :------ | :------ |
| `debug` | `message`: `string` |
| `error` | `node`: [`Node`](../classes/Node.md), `error`: `Error` |
| `nodeConnect` | `node`: [`Node`](../classes/Node.md) |
| `nodeDisconnect` | `node`: [`Node`](../classes/Node.md), `code`: `number`, `reason`: `string` |
| `nodeResume` | `node`: [`Node`](../classes/Node.md) |
| `playerConnect` | `player`: [`Player`](../classes/Player.md) |
| `playerCreate` | `player`: [`Player`](../classes/Player.md) |
| `playerDestroy` | `player`: [`Player`](../classes/Player.md) |
| `playerDisconnect` | `player`: [`Player`](../classes/Player.md), `code`: `number`, `reason`: `string` |
| `pong` | `node`: [`Node`](../classes/Node.md), `buffer`: `Buffer` |
| `queueEnd` | `player`: [`Player`](../classes/Player.md) |
| `raw` | `node`: [`Node`](../classes/Node.md), `payload`: `unknown` |
| `trackAdd` | `player`: [`Player`](../classes/Player.md), `tracks`: [`Track`](../classes/Track.md) \| `UnresolvedTrack` \| ([`Track`](../classes/Track.md) \| `UnresolvedTrack`)[] |
| `trackEnd` | `player`: [`Player`](../classes/Player.md), `track`: [`Track`](../classes/Track.md), `reason`: [`TrackEndReason`](Node.types.md#trackendreason) |
| `trackException` | `player`: [`Player`](../classes/Player.md), `track`: [`Track`](../classes/Track.md) \| `UnresolvedTrack`, `exception`: [`LoadException`](REST.types.md#loadexception) & \{ `cause`: `string` \} |
| `trackStart` | `player`: [`Player`](../classes/Player.md), `track`: [`Track`](../classes/Track.md) |
| `trackStuck` | `player`: [`Player`](../classes/Player.md), `track`: [`Track`](../classes/Track.md), `thresholdMs`: `number` |
| `warn` | `node`: [`Node`](../classes/Node.md), `warn`: `string` |

#### Defined in

[@types/LavaShark.types.ts:46](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/LavaShark.types.ts#L46)

___

### LavaSharkOptions

Ƭ **LavaSharkOptions**: `Object`

主要建構子選項

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `defaultSearchSource?` | [`SEARCH_SOURCE`](LavaShark.types.md#search_source) | 預設的歌曲搜尋來源 |
| `disabledSources?` | [`UNRESOLVED_SOURCES`](LavaShark.types.md#unresolved_sources)[] | 停用 Spotify、Apple Music 或 Deezer |
| `nodes` | [`NodeOptions`](Node.types.md#nodeoptions)[] | Lavalink 節點陣列 |
| `sendWS` | (`guildId`: `string`, `payload`: [`OutgoingDiscordPayload`](LavaShark.types.md#outgoingdiscordpayload)) => `void` | 將語音頻道連接資料傳送到 Discord 的函式 |
| `spotify?` | [`SpotifyConfig`](LavaShark.types.md#spotifyconfig) | Spotify 憑證 |
| `unresolvedSearchSource?` | [`SEARCH_SOURCE`](LavaShark.types.md#search_source) | 預設用於解析未解析歌曲（unresolved tracks）的搜尋來源 |
| `useISRC?` | `boolean` | 是否使用 ISRC 搜尋來解析歌曲 |

#### Defined in

[@types/LavaShark.types.ts:83](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/LavaShark.types.ts#L83)

___

### Metadata

Ƭ **Metadata**: `Pick`\<[`TrackInfo`](Track.types.md#trackinfo), ``"title"`` \| ``"author"`` \| ``"uri"``\> & \{ `duration`: [`Timestamp`](interfaces/Track.types.Timestamp.md) ; `isrc?`: `string` ; `source`: `string` \}

#### Defined in

[@types/LavaShark.types.ts:38](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/LavaShark.types.ts#L38)

___

### OutgoingDiscordPayload

Ƭ **OutgoingDiscordPayload**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `d` | `Record`\<`string`, `unknown`\> |
| `op` | `number` |

#### Defined in

[@types/LavaShark.types.ts:67](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/LavaShark.types.ts#L67)

___

### SEARCH_SOURCE

Ƭ **SEARCH_SOURCE**: ``"youtube"`` \| ``"youtubemusic"`` \| ``"soundcloud"``

#### Defined in

[@types/LavaShark.types.ts:72](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/LavaShark.types.ts#L72)

___

### SpotifyConfig

Ƭ **SpotifyConfig**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `clientId` | `string` |
| `clientSecret` | `string` |
| `market?` | `string` |

#### Defined in

[@types/LavaShark.types.ts:76](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/LavaShark.types.ts#L76)

___

### UNRESOLVED_SOURCES

Ƭ **UNRESOLVED_SOURCES**: ``"APPLE_MUSIC"`` \| ``"DEEZER"`` \| ``"SPOTIFY"``

#### Defined in

[@types/LavaShark.types.ts:74](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/LavaShark.types.ts#L74)

___

### VoiceServerUpdateData

Ƭ **VoiceServerUpdateData**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `endpoint` | `string` |
| `guild_id` | `string` |
| `token` | `string` |

#### Defined in

[@types/LavaShark.types.ts:27](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/LavaShark.types.ts#L27)

___

### VoiceServerUpdatePayload

Ƭ **VoiceServerUpdatePayload**: [`IncomingDiscordPayload`](LavaShark.types.md#incomingdiscordpayload) & \{ `d`: [`VoiceServerUpdateData`](LavaShark.types.md#voiceserverupdatedata) ; `t`: ``"VOICE_SERVER_UPDATE"`` \}

#### Defined in

[@types/LavaShark.types.ts:33](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/LavaShark.types.ts#L33)

___

### VoiceStateUpdatePayload

Ƭ **VoiceStateUpdatePayload**: [`IncomingDiscordPayload`](LavaShark.types.md#incomingdiscordpayload) & \{ `d`: \{ `channel_id`: `string` \| ``null`` ; `guild_id`: `string` ; `session_id`: `string` ; `user_id`: `string` \} ; `t`: ``"VOICE_STATE_UPDATE"`` \}

#### Defined in

[@types/LavaShark.types.ts:17](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/LavaShark.types.ts#L17)
