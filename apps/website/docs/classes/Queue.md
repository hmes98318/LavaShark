# Queue

## Table of contents

### Constructors

- [constructor](Queue.md#constructor)

### Properties

- [tracks](Queue.md#tracks)

### Accessors

- [duration](Queue.md#duration)
- [size](Queue.md#size)

### Methods

- [add](Queue.md#add)
- [clear](Queue.md#clear)
- [insert](Queue.md#insert)
- [move](Queue.md#move)
- [poll](Queue.md#poll)
- [remove](Queue.md#remove)
- [shuffle](Queue.md#shuffle)
- [skipNTracks](Queue.md#skipntracks)
- [swap](Queue.md#swap)

## Constructors

### constructor

• **new Queue**(): [`Queue`](Queue.md)

#### Defined in

[lib/queue/Queue.ts:8](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L8)

## Properties

### tracks

• **tracks**: (`UnresolvedTrack` \| [`Track`](Track.md))[]

#### Defined in

[lib/queue/Queue.ts:6](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L6)

## Accessors

### duration

• `get` **duration**(): `number`

Gets the queue duration in milliseconds.

#### Returns

`number`

#### Defined in

[lib/queue/Queue.ts:22](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L22)

___

### size

• `get` **size**(): `number`

Gets the queue size.

#### Returns

`number`

#### Defined in

[lib/queue/Queue.ts:15](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L15)

## Methods

### add

▸ **add**(`track`): `void`

[Internal] Adds a track to the queue. External users should use Player.addTracks() method instead.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `track` | `UnresolvedTrack` \| [`Track`](Track.md) | The track to add to the queue |

#### Returns

`void`

#### Defined in

[lib/queue/Queue.ts:30](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L30)

___

### clear

▸ **clear**(): `void`

Clears the queue.

#### Returns

`void`

#### Defined in

[lib/queue/Queue.ts:80](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L80)

___

### insert

▸ **insert**(`index`, `track`): `boolean`

Inserts a track at the specified index, moving subsequent tracks back.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `index` | `number` | The index at which to insert the track. |
| `track` | `UnresolvedTrack` \| [`Track`](Track.md) | The track to insert. |

#### Returns

`boolean`

Returns false if the index is out of range.

#### Defined in

[lib/queue/Queue.ts:40](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L40)

___

### move

▸ **move**(`from`, `to`): `boolean`

Moves a track to another position, shifting the tracks in between.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `from` | `number` | The current index of the track. |
| `to` | `number` | The index the track has afterwards. |

#### Returns

`boolean`

Returns false if an index is out of range.

#### Defined in

[lib/queue/Queue.ts:120](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L120)

___

### poll

▸ **poll**(): `UnresolvedTrack` \| [`Track`](Track.md) \| ``null``

Polls the queue for the next track.

#### Returns

`UnresolvedTrack` \| [`Track`](Track.md) \| ``null``

The next track in the queue or null if the queue is empty.

#### Defined in

[lib/queue/Queue.ts:53](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L53)

___

### remove

▸ **remove**(): `boolean`

Removes the first track in the queue.

#### Returns

`boolean`

Returns true if the track was successfully removed, false otherwise

#### Defined in

[lib/queue/Queue.ts:88](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L88)

▸ **remove**(`index`): `boolean`

Removes the track at the specified position.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `index` | `number` | The index of the track to remove. |

#### Returns

`boolean`

Returns true if the track was successfully removed, false otherwise

#### Defined in

[lib/queue/Queue.ts:94](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L94)

▸ **remove**(`start`, `end`): `boolean`

Removes the tracks in the specified range.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `start` | `number` | The start index of the range. |
| `end` | `number` | The end index of the range, which is removed too. |

#### Returns

`boolean`

Returns true if the tracks were successfully removed, false otherwise

#### Defined in

[lib/queue/Queue.ts:101](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L101)

___

### shuffle

▸ **shuffle**(): `void`

Shuffles the queue

#### Returns

`void`

#### Defined in

[lib/queue/Queue.ts:68](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L68)

___

### skipNTracks

▸ **skipNTracks**(`n`): `void`

Remove the next n tracks from the queue

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `n` | `number` | The number of tracks to skip |

#### Returns

`void`

#### Defined in

[lib/queue/Queue.ts:61](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L61)

___

### swap

▸ **swap**(`index1`, `index2`): `boolean`

Exchanges the positions of two tracks.

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `index1` | `number` | The index of one track. |
| `index2` | `number` | The index of the other track. |

#### Returns

`boolean`

Returns false if an index is out of range.

#### Defined in

[lib/queue/Queue.ts:134](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L134)
