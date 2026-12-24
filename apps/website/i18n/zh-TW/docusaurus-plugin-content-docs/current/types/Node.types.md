# @types/Node

## Table of contents

### Interfaces

- [PlayerEventPayload](./interfaces/Node.types.PlayerEventPayload.md)
- [ReadyPayload](./interfaces/Node.types.ReadyPayload.md)
- [TrackEndEvent](./interfaces/Node.types.TrackEndEvent.md)
- [TrackExceptionEvent](./interfaces/Node.types.TrackExceptionEvent.md)
- [TrackStartEvent](./interfaces/Node.types.TrackStartEvent.md)
- [TrackStuckEvent](./interfaces/Node.types.TrackStuckEvent.md)
- [WebSocketClosedEvent](./interfaces/Node.types.WebSocketClosedEvent.md)

### Type Aliases

- [Info](Node.types.md#info)
- [NodeOptions](Node.types.md#nodeoptions)
- [NodeStats](Node.types.md#nodestats)
- [PlayerState](Node.types.md#playerstate)
- [RoutePlannerDetails](Node.types.md#routeplannerdetails)
- [RoutePlannerStatus](Node.types.md#routeplannerstatus)
- [TrackEndReason](Node.types.md#trackendreason)
- [version](Node.types.md#version)

## Type Aliases

### Info

Ƭ **Info**: `Object`

Lavalink 資訊

#### Type declaration

| Name | Type |
| :------ | :------ |
| `buildTime` | `number` |
| `filters` | `string`[] |
| `git` | \{ `branch`: `string` ; `commit`: `string` ; `commitTime`: `number` \} |
| `git.branch` | `string` |
| `git.commit` | `string` |
| `git.commitTime` | `number` |
| `jvm` | `string` |
| `lavaplayer` | `string` |
| `plugins` | \{ `name`: `string` ; `version`: `string` \}[] |
| `sourceManagers` | `string`[] |
| `version` | \{ `major`: `number` ; `minor`: `number` ; `patch`: `number` ; `preRelease`: `string` \| ``null`` ; `semver`: `string` \} |
| `version.major` | `number` |
| `version.minor` | `number` |
| `version.patch` | `number` |
| `version.preRelease` | `string` \| ``null`` |
| `version.semver` | `string` |

#### Defined in

[@types/Node.types.ts:82](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L82)

___

### NodeOptions

Ƭ **NodeOptions**: `Object`

Lavalink 節點選項

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `followRedirects?` | `boolean` | 是否遵循重定向（預設：true） |
| `hostname` | `string` | 節點主機名 |
| `id?` | `string` | 節點識別名稱 |
| `maxRetryAttempts?` | `number` | 最大重試次數 |
| `password?` | `string` | 節點密碼 |
| `port` | `number` | 節點端口 |
| `resumeTimeout?` | `number` | 恢復超時，以秒為單位（預設：60 秒） |
| `resuming?` | `boolean` | 客戶端斷線後是否恢復 session（預設：true） |
| `retryAttemptsInterval?` | `number` | 重試嘗試之間的間隔 |
| `secure?` | `boolean` | 是否使用 SSL/TLS |

#### Defined in

[@types/Node.types.ts:6](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L6)

___

### NodeStats

Ƭ **NodeStats**: `Object`

Lavalink 節點統計資訊

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `cpu` | \{ `cores`: `number` ; `lavalinkLoad`: `number` ; `systemLoad`: `number` \} | CPU 統計資訊，[0, 1] |
| `cpu.cores` | `number` | - |
| `cpu.lavalinkLoad` | `number` | - |
| `cpu.systemLoad` | `number` | - |
| `frameStats?` | \{ `deficit`: `number` ; `nulled`: `number` ; `sent`: `number` \} | 音訊幀統計 |
| `frameStats.deficit` | `number` | - |
| `frameStats.nulled` | `number` | - |
| `frameStats.sent` | `number` | - |
| `memory` | \{ `allocated`: `number` ; `free`: `number` ; `reservable`: `number` ; `used`: `number` \} | RAM 統計資訊，以 byte 為單位 |
| `memory.allocated` | `number` | - |
| `memory.free` | `number` | - |
| `memory.reservable` | `number` | - |
| `memory.used` | `number` | - |
| `players` | `number` | 總共的 Player 數量 |
| `playingPlayers` | `number` | 正在播放的 Player 數量 |
| `uptime` | `number` | Lavalink 節點正常運行時間，以秒為單位 |

#### Defined in

[@types/Node.types.ts:30](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L30)

___

### PlayerState

Ƭ **PlayerState**: `Object`

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `connected` | `boolean` | Player 是否已連接 Discord 語音網關 |
| `position?` | `number` | Track 位置（以毫秒為單位） |
| `time` | `number` | 選取位置時的 Unix 時間戳 |

#### Defined in

[@types/Node.types.ts:153](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L153)

___

### RoutePlannerDetails

Ƭ **RoutePlannerDetails**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `blockIndex?` | `string` |
| `currentAddressIndex?` | `string` |
| `failingAddresses` | \{ `address`: `string` ; `failingTime`: `string` ; `failingTimestamp`: `number` \}[] |
| `ipBlock` | \{ `size`: `string` ; `type`: `string` \} |
| `ipBlock.size` | `string` |
| `ipBlock.type` | `string` |

#### Defined in

[@types/Node.types.ts:64](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L64)

___

### RoutePlannerStatus

Ƭ **RoutePlannerStatus**: `Object`

路徑規劃器 API

#### Type declaration

| Name | Type |
| :------ | :------ |
| `class` | `string` \| ``null`` |
| `details` | [`RoutePlannerDetails`](Node.types.md#routeplannerdetails) \| ``null`` |

#### Defined in

[@types/Node.types.ts:59](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L59)

___

### TrackEndReason

Ƭ **TrackEndReason**: ``"finished"`` \| ``"loadFailed"`` \| ``"stopped"`` \| ``"replaced"`` \| ``"cleanup"``

Lavalink v4 在 `TrackEndEvent` 中傳送的歌曲結束原因。

#### Defined in

[@types/Node.types.ts:127](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L127)

___

### version

Ƭ **version**: `string`

Lavalink 版本

#### Defined in

[@types/Node.types.ts:79](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L79)
