---
sidebar_position: 4
---

# FAQ

### Node can't connect
If your node is unable to connect, please check the version of your Lavalink node.  
**LavaShark v2** only supports **Lavalink v4** nodes.  


### The voice connection closes with code 4017
Discord only accepts voice connections with DAVE end-to-end encryption. Use **Lavalink v4.2.0** or higher and **LavaShark v2.3.2** or higher.  
The close code is reported by the `playerDisconnect` event.


### The bot joined the voice channel, but there was no sound playing.
Check if you have registered the [`GuildVoiceStates`](https://discord-api-types.dev/api/discord-api-types-v10/enum/GatewayIntentBits) gateway intent  
and if you have registered the `raw` event on the Discord client.

```js
client.on('raw', (packet) => client.lavashark.handleVoiceUpdate(packet));
```


### Executed Player.connect(), but the bot didn't join the voice channel.
Check if you're using **await** when calling `Player.connect()` and ensure that you've initialized `sendWS()` when creating the LavaShark instance.  

```js
client.lavashark = new LavaShark({
    nodes: nodeList,
    sendWS: (guildId, payload) => { client.guilds.cache.get(guildId)?.shard.send(payload); }
});
```


### Spotify links fail with `HTTP 403: Active premium subscription required`
Spotify links work without credentials, so leave the `spotify` option out.  
With `clientId` and `clientSecret` LavaShark uses the official Spotify Web API, and Spotify requires the owner of that app to have a Premium subscription.
