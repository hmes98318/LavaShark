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

[@types/Player.types.ts:6](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Player.types.ts#L6)

___

### PlayOptions

Ƭ **PlayOptions**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `endTime?` | `number` |
| `noReplace?` | `boolean` |
| `paused?` | `boolean` |
| `startTime?` | `number` |

#### Defined in

[@types/Player.types.ts:26](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Player.types.ts#L26)

___

### VoiceState

Ƭ **VoiceState**: `Object`

#### Type declaration

| Name | Type |
| :------ | :------ |
| `event?` | [`VoiceServerUpdateData`](LavaShark.types.md#voiceserverupdatedata) |
| `sessionId?` | `string` |

#### Defined in

[@types/Player.types.ts:21](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/@types/Player.types.ts#L21)
