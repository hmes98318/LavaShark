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

Lavalink Info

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

Lavalink node options

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `followRedirects?` | `boolean` | Whether to follow redirects or not (default: true) |
| `hostname` | `string` | The node hostname |
| `id?` | `string` | The node identifier |
| `maxRetryAttempts?` | `number` | The max number of retry attempts |
| `password?` | `string` | The node password |
| `port` | `number` | The node port |
| `resumeTimeout?` | `number` | The resume timeout, in seconds (default: 60s) |
| `resuming?` | `boolean` | Whether to resume the session after the client disconnects (default: true) |
| `retryAttemptsInterval?` | `number` | The interval between retry attempts |
| `secure?` | `boolean` | Whether to use SSL/TLS or not |

#### Defined in

[@types/Node.types.ts:6](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L6)

___

### NodeStats

Ƭ **NodeStats**: `Object`

Lavalink node stats

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `cpu` | \{ `cores`: `number` ; `lavalinkLoad`: `number` ; `systemLoad`: `number` \} | CPU stats, [0, 1] |
| `cpu.cores` | `number` | - |
| `cpu.lavalinkLoad` | `number` | - |
| `cpu.systemLoad` | `number` | - |
| `frameStats?` | \{ `deficit`: `number` ; `nulled`: `number` ; `sent`: `number` \} | Audio frame stats |
| `frameStats.deficit` | `number` | - |
| `frameStats.nulled` | `number` | - |
| `frameStats.sent` | `number` | - |
| `memory` | \{ `allocated`: `number` ; `free`: `number` ; `reservable`: `number` ; `used`: `number` \} | RAM stats, in bytes |
| `memory.allocated` | `number` | - |
| `memory.free` | `number` | - |
| `memory.reservable` | `number` | - |
| `memory.used` | `number` | - |
| `players` | `number` | The total player amount |
| `playingPlayers` | `number` | The amount of playing players |
| `uptime` | `number` | The lavalink node uptime, in seconds |

#### Defined in

[@types/Node.types.ts:30](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L30)

___

### PlayerState

Ƭ **PlayerState**: `Object`

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `connected` | `boolean` | Whether the player is connected to discord voice gateway |
| `position?` | `number` | Track position in ms |
| `time` | `number` | Unix timestamp when the position was picked |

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

Route planner API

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

The track end reasons that Lavalink v4 sends in a `TrackEndEvent`.

#### Defined in

[@types/Node.types.ts:127](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L127)

___

### version

Ƭ **version**: `string`

Lavalink version

#### Defined in

[@types/Node.types.ts:79](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Node.types.ts#L79)
