# @types/Player

## Table of contents

### Type Aliases

- [PlayerOptions](Player.types.md#playeroptions)
- [PlayOptions](Player.types.md#playoptions)
- [VoiceState](Player.types.md#voicestate)

## Type Aliases

### PlayerOptions

Ƭ **PlayerOptions**: `Object`

#### Type declaration

| Name | Type | Description |
| :------ | :------ | :------ |
| `guildId` | `string` | The guild id that player belongs to |
| `queue?` | [`Queue`](../classes/Queue.md) | The queue object that player will use |
| `selfDeaf?` | `boolean` | Whether the bot joins the voice channel deafened or not |
| `selfMute?` | `boolean` | Whether the bot joins the voice channel muted or not |
| `textChannelId?` | `string` | The text channel id |
| `voiceChannelId` | `string` | The voice channel id |

#### Defined in

[@types/Player.types.ts:6](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Player.types.ts#L6)

___

### PlayOptions

Ƭ **PlayOptions**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `endTime?` | `number` |
| `noReplace?` | `boolean` |
| `pause?` | `boolean` |
| `startTime?` | `number` |

#### Defined in

[@types/Player.types.ts:26](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Player.types.ts#L26)

___

### VoiceState

Ƭ **VoiceState**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `event?` | [`VoiceServerUpdateData`](LavaShark.types.md#voiceserverupdatedata) |
| `sessionId?` | `string` |

#### Defined in

[@types/Player.types.ts:21](https://github.com/hmes98318/LavaShark/blob/ee3fee71828ee0b2b55c816fc0e598e404c31364/src/@types/Player.types.ts#L21)
