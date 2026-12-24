---
sidebar_position: 4
---

# FAQ

### Node can't connect
If your node is unable to connect, please check the version of your Lavalink node.  
**LavaShark v2** only supports **Lavalink v4** nodes.  
Check that `hostname`, `port`, `password` and `secure` of the node options match your Lavalink server. The `error` event says why a connection failed.


### The process exits with an unhandled `error` event
Node.js ends the process when an `error` event has no listener. Listen to it on the LavaShark instance:

```js
client.lavashark.on('error', (node, err) => {
    console.error('[LavaShark]', `Error on node ${node.identifier}`, err.message);
});
```


### The voice connection closes with code 4017
Discord only accepts voice connections with DAVE end-to-end encryption. Use **Lavalink v4.2.0** or higher and **LavaShark v2.3.2** or higher.  
The close code is reported by the `playerDisconnect` event.


### The bot joined the voice channel, but there was no sound playing.
Check if you have registered the [`GuildVoiceStates`](https://discord-api-types.dev/api/discord-api-types-v10/enum/GatewayIntentBits) gateway intent  
and if you have registered the `raw` event on the Discord client.

```js
client.on('raw', (packet) => client.lavashark.handleVoiceUpdate(packet));
```

**Lavalink v4.3.0** sends no audio while the bot is alone in the voice channel, so a track ends with `cleanup` after about 70 seconds.


### Executed Player.connect(), but the bot didn't join the voice channel.
Check if you're using **await** when calling `Player.connect()` and ensure that you've initialized `sendWS()` when creating the LavaShark instance.  

```js
client.lavashark = new LavaShark({
    nodes: nodeList,
    sendWS: (guildId, payload) => { client.guilds.cache.get(guildId)?.shard.send(payload); }
});
```


### A track does not load or does not play
The `trackException` event says what went wrong. The queue goes on with the next track.

```js
client.lavashark.on('trackException', (player, track, exception) => {
    console.error(`${track.title}: ${exception.message} (${exception.cause})`);
});
```

For YouTube, keep the youtube plugin of your Lavalink server up to date. YouTube can refuse some videos or ask to sign in, depending on the IP address of the node. The [configuration file](./server-config.md#configuration-file) shows how to set up OAuth and a remote cipher server.


### SoundCloud links and searches fail
Lavalink v4.3.0 cannot load SoundCloud tracks at the moment, so LavaShark has no `soundcloud` search source.


### How are Spotify, Apple Music and Deezer links played?
LavaShark reads the information of the tracks, and searches for a track on `unresolvedSearchSource` (`youtube` by default) when it is about to play. With `useISRC` it searches for the ISRC first. The audio does not come from the linked service, so it can differ from the original.  
Spotify links need no credentials. The official Spotify API, used when you set credentials, requires the owner of the app to have a Premium subscription.


### The bot was disconnected from the voice channel, but the player is still there
The player is kept when someone else removes the bot from its channel. Listen to `playerVoiceLeave` to destroy the player, or call `player.connect()` to join again.

```js
client.lavashark.on('playerVoiceLeave', (player) => player.destroy());
```


### How do I stop playback?
`await player.stop()` clears the queue and ends the current track, also one that is being repeated. `queueEnd` follows, so a listener that destroys the player on `queueEnd` also makes the bot leave the channel.  
`player.skip()` moves on to the next track, and `player.destroy()` leaves the channel and removes the player.


### My code broke after updating from v2.4
A `^2.4.0` dependency also installs v2.5.0, which has incompatible changes. The most common ones:

* `PlayOptions.pause` is renamed to `paused`.
* The result of `search()` has no `data`, use `tracks` and `exception`.
* `queue.move()` now moves a track, use `queue.swap()` to exchange two tracks.
* `queue.remove(start, end)` also removes the track at `end`.
* `player.queueDuration` is removed, use `player.queue.duration`.

The [v2.5.0 release notes](https://github.com/hmes98318/LavaShark/releases/tag/v2.5.0) list all changes. To stay on v2.4, depend on `~2.4.0`.
