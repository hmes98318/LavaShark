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

獲取隊列的持續時間，以毫秒為單位。

#### Returns

`number`

#### Defined in

[lib/queue/Queue.ts:22](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L22)

___

### size

• `get` **size**(): `number`

獲取隊列的大小

#### Returns

`number`

#### Defined in

[lib/queue/Queue.ts:15](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L15)

## Methods

### add

▸ **add**(`track`): `void`

[內部使用] 將音軌添加到隊列中。外部使用者應使用 Player.addTracks() 方法代替。

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `track` | `UnresolvedTrack` \| [`Track`](Track.md) | 要添加到隊列的歌曲 |

#### Returns

`void`

#### Defined in

[lib/queue/Queue.ts:30](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L30)

___

### clear

▸ **clear**(): `void`

清空隊列

#### Returns

`void`

#### Defined in

[lib/queue/Queue.ts:80](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L80)

___

### insert

▸ **insert**(`index`, `track`): `boolean`

在指定索引處插入歌曲，向後移動後續歌曲。

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `index` | `number` | 插入歌曲的索引位置 |
| `track` | `UnresolvedTrack` \| [`Track`](Track.md) | 要插入的歌曲 |

#### Returns

`boolean`

索引超出範圍時回傳 false。

#### Defined in

[lib/queue/Queue.ts:40](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L40)

___

### move

▸ **move**(`from`, `to`): `boolean`

把歌曲移到另一個位置，中間的歌曲依序遞補。

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `from` | `number` | 歌曲目前的索引位置 |
| `to` | `number` | 移動後歌曲所在的索引位置 |

#### Returns

`boolean`

索引超出範圍時回傳 false。

#### Defined in

[lib/queue/Queue.ts:120](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L120)

___

### poll

▸ **poll**(): `UnresolvedTrack` \| [`Track`](Track.md) \| ``null``

從隊列中取出下一首歌曲

#### Returns

`UnresolvedTrack` \| [`Track`](Track.md) \| ``null``

隊列中的下一首歌曲，如果隊列為空則返回 null

#### Defined in

[lib/queue/Queue.ts:53](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L53)

___

### remove

▸ **remove**(): `boolean`

移除隊列中的第一首歌曲

#### Returns

`boolean`

如果歌曲成功移除則返回 true，否則返回 false

#### Defined in

[lib/queue/Queue.ts:88](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L88)

▸ **remove**(`index`): `boolean`

移除指定位置的歌曲

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `index` | `number` | 要移除的歌曲的索引 |

#### Returns

`boolean`

如果歌曲成功移除則返回 true，否則返回 false

#### Defined in

[lib/queue/Queue.ts:94](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L94)

▸ **remove**(`start`, `end`): `boolean`

移除指定範圍內的歌曲

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `start` | `number` | 範圍的開始索引 |
| `end` | `number` | 範圍的結束索引，該首也會移除 |

#### Returns

`boolean`

如果歌曲成功移除則返回 true，否則返回 false

#### Defined in

[lib/queue/Queue.ts:101](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L101)

___

### shuffle

▸ **shuffle**(): `void`

隨機打亂隊列

#### Returns

`void`

#### Defined in

[lib/queue/Queue.ts:68](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L68)

___

### skipNTracks

▸ **skipNTracks**(`n`): `void`

從隊列中移除接下來的 n 首歌曲

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `n` | `number` | 要跳過的歌曲數量 |

#### Returns

`void`

#### Defined in

[lib/queue/Queue.ts:61](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L61)

___

### swap

▸ **swap**(`index1`, `index2`): `boolean`

交換兩首歌曲的位置。

#### Parameters

| Name | Type | Description |
| :------ | :------ | :------ |
| `index1` | `number` | 其中一首歌曲的索引 |
| `index2` | `number` | 另一首歌曲的索引 |

#### Returns

`boolean`

索引超出範圍時回傳 false。

#### Defined in

[lib/queue/Queue.ts:134](https://github.com/hmes98318/LavaShark/blob/70a969e3525d8c76edf1190b19e5457ed279060c/src/lib/queue/Queue.ts#L134)
