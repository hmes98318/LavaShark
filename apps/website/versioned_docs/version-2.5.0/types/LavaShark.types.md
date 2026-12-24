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

[@types/LavaShark.types.ts:10](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaShark.types.ts#L10)

___

### LavaSharkEvents

Ƭ **LavaSharkEvents**: `Object`

LavaShark events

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
| `playerVoiceLeave` | `player`: [`Player`](../classes/Player.md), `channelId`: `string` |
| `pong` | `node`: [`Node`](../classes/Node.md), `buffer`: `Buffer` |
| `queueEnd` | `player`: [`Player`](../classes/Player.md) |
| `raw` | `node`: [`Node`](../classes/Node.md), `payload`: `unknown` |
| `trackAdd` | `player`: [`Player`](../classes/Player.md), `tracks`: [`Track`](../classes/Track.md) \| `UnresolvedTrack` \| ([`Track`](../classes/Track.md) \| `UnresolvedTrack`)[] |
| `trackEnd` | `player`: [`Player`](../classes/Player.md), `track`: [`Track`](../classes/Track.md), `reason`: [`TrackEndReason`](Node.types.md#trackendreason) |
| `trackException` | `player`: [`Player`](../classes/Player.md), `track`: [`Track`](../classes/Track.md) \| `UnresolvedTrack`, `exception`: [`LoadException`](REST.types.md#loadexception) |
| `trackStart` | `player`: [`Player`](../classes/Player.md), `track`: [`Track`](../classes/Track.md) |
| `trackStuck` | `player`: [`Player`](../classes/Player.md), `track`: [`Track`](../classes/Track.md), `thresholdMs`: `number` |
| `warn` | `node`: [`Node`](../classes/Node.md), `warn`: `string` |

#### Defined in

[@types/LavaShark.types.ts:46](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaShark.types.ts#L46)

___

### LavaSharkOptions

Ƭ **LavaSharkOptions**: `Object`

Main constructor options

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `defaultSearchSource?` | [`SEARCH_SOURCE`](LavaShark.types.md#search_source) | The default source to search for tracks |
| `disabledSources?` | [`UNRESOLVED_SOURCES`](LavaShark.types.md#unresolved_sources)[] | Disables spotify, apple music or deezer |
| `nodes` | [`NodeOptions`](Node.types.md#nodeoptions)[] | The array of lavalink nodes |
| `sendWS` | (`guildId`: `string`, `payload`: [`OutgoingDiscordPayload`](LavaShark.types.md#outgoingdiscordpayload)) => `void` | Function to send voice channel connect payloads to discord |
| `spotify?` | [`SpotifyConfig`](LavaShark.types.md#spotifyconfig) | The spotify credentials |
| `unresolvedSearchSource?` | [`SEARCH_SOURCE`](LavaShark.types.md#search_source) | The default source to search for unresolved tracks |
| `useISRC?` | `boolean` | Whether to search for ISRC to resolve tracks or not |

#### Defined in

[@types/LavaShark.types.ts:94](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaShark.types.ts#L94)

___

### Metadata

Ƭ **Metadata**: `Pick`\<[`TrackInfo`](Track.types.md#trackinfo), ``"title"`` \| ``"author"`` \| ``"uri"``\> & \{ `duration`: [`Timestamp`](interfaces/Track.types.Timestamp.md) ; `isrc?`: `string` ; `source`: `string` \}

#### Defined in

[@types/LavaShark.types.ts:38](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaShark.types.ts#L38)

___

### OutgoingDiscordPayload

Ƭ **OutgoingDiscordPayload**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `d` | `Record`\<`string`, `unknown`\> |
| `op` | `number` |

#### Defined in

[@types/LavaShark.types.ts:72](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaShark.types.ts#L72)

___

### SEARCH_SOURCE

Ƭ **SEARCH_SOURCE**: ``"youtube"`` \| ``"youtubemusic"``

#### Defined in

[@types/LavaShark.types.ts:77](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaShark.types.ts#L77)

___

### SpotifyConfig

Ƭ **SpotifyConfig**: `Object`

Credentials for the official Spotify Web API. Spotify links work without them: leave the `spotify` option out, and an empty `clientId` or `clientSecret` does the same. Spotify requires the owner of the app to have a Premium subscription; what the official API refuses is looked up without the credentials.

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `clientId` | `string` | - |
| `clientSecret` | `string` | - |
| `market?` | `string` | The country whose catalog is read with the credentials, as an ISO 3166-1 alpha-2 code, `US` by default |

#### Defined in

[@types/LavaShark.types.ts:86](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaShark.types.ts#L86)

___

### UNRESOLVED_SOURCES

Ƭ **UNRESOLVED_SOURCES**: ``"APPLE_MUSIC"`` \| ``"DEEZER"`` \| ``"SPOTIFY"``

#### Defined in

[@types/LavaShark.types.ts:79](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaShark.types.ts#L79)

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

[@types/LavaShark.types.ts:27](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaShark.types.ts#L27)

___

### VoiceServerUpdatePayload

Ƭ **VoiceServerUpdatePayload**: [`IncomingDiscordPayload`](LavaShark.types.md#incomingdiscordpayload) & \{ `d`: [`VoiceServerUpdateData`](LavaShark.types.md#voiceserverupdatedata) ; `t`: ``"VOICE_SERVER_UPDATE"`` \}

#### Defined in

[@types/LavaShark.types.ts:33](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaShark.types.ts#L33)

___

### VoiceStateUpdatePayload

Ƭ **VoiceStateUpdatePayload**: [`IncomingDiscordPayload`](LavaShark.types.md#incomingdiscordpayload) & \{ `d`: \{ `channel_id`: `string` \| ``null`` ; `guild_id`: `string` ; `session_id`: `string` ; `user_id`: `string` \} ; `t`: ``"VOICE_STATE_UPDATE"`` \}

#### Defined in

[@types/LavaShark.types.ts:17](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/LavaShark.types.ts#L17)
