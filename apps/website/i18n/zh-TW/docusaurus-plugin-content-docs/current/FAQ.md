---
sidebar_position: 4
---

# FAQ 常見問題

### 節點無法連接
如果你的節點無法連接，請檢查你的 Lavalink 節點版本。  
**LavaShark v2** 只支援 **Lavalink v4** 節點。  
請確認節點選項的 `hostname`、`port`、`password`、`secure` 和你的 Lavalink 伺服器一致。連線失敗的原因可從 `error` 事件取得。


### 程式因未處理的 `error` 事件而結束
`error` 事件沒有任何監聽者時，Node.js 會結束程式。請在 LavaShark 實例上監聽：

```js
client.lavashark.on('error', (node, err) => {
    console.error('[LavaShark]', `Error on node ${node.identifier}`, err.message);
});
```


### 語音連線以代碼 4017 關閉
Discord 只接受使用 DAVE 端對端加密的語音連線。請使用 **Lavalink v4.2.0** 或更高版本，以及 **LavaShark v2.3.2** 或更高版本。  
關閉代碼可從 `playerDisconnect` 事件取得。


### 機器人加入頻道但沒有任何聲音播出
檢查你是否註冊了 [`GuildVoiceStates`](https://discord-api-types.dev/api/discord-api-types-v10/enum/GatewayIntentBits) 的網關意圖，  
以及是否在 discord 的 client 上註冊 `raw` 事件。

```js
client.on('raw', (packet) => client.lavashark.handleVoiceUpdate(packet));
```

**Lavalink v4.3.0** 在機器人獨自於語音頻道時不會送出聲音，歌曲約 70 秒後以 `cleanup` 結束。


### 執行了Player.connect()，但機器人沒有加入語音頻道。
檢查調用 `Player.connect()` 時是否使用 **await**，並確保在創建 LavaShark 實例時已初始化 `sendWS()`。  

```js
client.lavashark = new LavaShark({
    nodes: nodeList,
    sendWS: (guildId, payload) => { client.guilds.cache.get(guildId)?.shard.send(payload); }
});
```


### 歌曲無法載入或無法播放
發生的問題可從 `trackException` 事件取得，隊列會接著播放下一首。

```js
client.lavashark.on('trackException', (player, track, exception) => {
    console.error(`${track.title}: ${exception.message} (${exception.cause})`);
});
```

播放 YouTube 時，請讓 Lavalink 伺服器的 youtube 外掛保持最新版本。YouTube 可能依節點的 IP 位址拒絕部分影片或要求登入。OAuth 和遠端 cipher 伺服器的設定方式請見[配置檔](./server-config.md#配置檔)。


### SoundCloud 的連結和搜尋失敗
Lavalink v4.3.0 目前無法載入 SoundCloud 歌曲，因此 LavaShark 沒有 `soundcloud` 搜尋來源。


### Spotify、Apple Music 和 Deezer 的連結是怎麼播放的？
LavaShark 讀取歌曲資訊，在歌曲即將播放時到 `unresolvedSearchSource`（預設 `youtube`）搜尋。啟用 `useISRC` 時會先用 ISRC 搜尋。音訊並非來自連結所屬的服務，因此可能和原曲有差異。  
Spotify 連結不需要憑證。設定憑證後使用的 Spotify 官方 API，要求 app 擁有者訂閱 Premium。


### 機器人被移出語音頻道，但 Player 還在
機器人被其他人移出頻道時，Player 會保留。請監聽 `playerVoiceLeave` 事件來摧毀 Player，或呼叫 `player.connect()` 重新加入。

```js
client.lavashark.on('playerVoiceLeave', (player) => player.destroy());
```


### 如何停止播放？
`await player.stop()` 會清空隊列並結束目前歌曲，單曲循環中也一樣。接著會發出 `queueEnd`，因此在 `queueEnd` 中摧毀 Player 的監聽者也會讓機器人離開頻道。  
`player.skip()` 會跳到下一首歌曲，`player.destroy()` 會離開頻道並移除 Player。


### 從 v2.4 更新後程式出錯
`^2.4.0` 的相依設定也會安裝 v2.5.0，而這個版本有不相容的變更。最常遇到的是：

* `PlayOptions.pause` 改名為 `paused`。
* `search()` 的結果沒有 `data`，請使用 `tracks` 和 `exception`。
* `queue.move()` 改為移動歌曲，交換兩首歌曲請使用 `queue.swap()`。
* `queue.remove(start, end)` 也會移除 `end` 位置的歌曲。
* `player.queueDuration` 已移除，請使用 `player.queue.duration`。

完整的變更請見 [v2.5.0 發版說明](https://github.com/hmes98318/LavaShark/releases/tag/v2.5.0)。要留在 v2.4，請將相依設定寫成 `~2.4.0`。
