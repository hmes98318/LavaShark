---
sidebar_position: 4
---

# FAQ 常見問題

### 節點無法連接
如果你的節點無法連接，請檢查你的 Lavalink 節點版本。  
**LavaShark v2** 只支援 **Lavalink v4** 節點。  


### 語音連線以代碼 4017 關閉
Discord 只接受使用 DAVE 端對端加密的語音連線。請使用 **Lavalink v4.2.0** 或更高版本，以及 **LavaShark v2.3.2** 或更高版本。  
關閉代碼可從 `playerDisconnect` 事件取得。


### 機器人加入頻道但沒有任何聲音播出
檢查你是否註冊了 [`GuildVoiceStates`](https://discord-api-types.dev/api/discord-api-types-v10/enum/GatewayIntentBits) 的網關意圖，  
以及是否在 discord 的 client 上註冊 `raw` 事件。

```js
client.on('raw', (packet) => client.lavashark.handleVoiceUpdate(packet));
```


### 執行了Player.connect()，但機器人沒有加入語音頻道。
檢查調用 `Player.connect()` 時是否使用 **await**，並確保在創建 LavaShark 實例時已初始化 `sendWS()`。  

```js
client.lavashark = new LavaShark({
    nodes: nodeList,
    sendWS: (guildId, payload) => { client.guilds.cache.get(guildId)?.shard.send(payload); }
});
```


### Spotify 連結失敗並顯示 `HTTP 403: Active premium subscription required`
Spotify 連結不需要憑證就能使用，請不要設定 `spotify` 選項。  
填了 `clientId` 和 `clientSecret` 後，LavaShark 會改用 Spotify 官方 Web API，而 Spotify 要求該應用程式的擁有者必須訂閱 Premium。
