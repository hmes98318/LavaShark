---
sidebar_position: 3
---

# Getting started

Here is an example tutorial for using discord.js v14 (14.22 or higher). If you're using an earlier version, please update it. The [discord.js Guide](https://discordjs.guide/) provides resources to help you with the update process.  

### Initializing the LavaShark and discord.js library  

```js
const { Client, GatewayIntentBits } = require('discord.js');
const { LavaShark } = require('lavashark');

const TOKEN = 'your_token'; // Discord bot token
const prefix = '-';         // Command prefix


const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates,
    ]
});

const lavashark = new LavaShark({
    nodes: [
        {
            id: 'Node 1',
            hostname: 'localhost',
            port: 2333,
            password: 'youshallnotpass'
        }
    ],
    sendWS: (guildId, payload) => { client.guilds.cache.get(guildId)?.shard.send(payload); }
});

client.lavashark = lavashark;
client.login(TOKEN);
```

### Registering events  

```js
// -- LavaShark events --

// Fired when a track starts playing
client.lavashark.on('trackStart', (player, track) => {
    const channel = client.channels.cache.get(player.textChannelId);
    channel.send(`Now playing \`${track.title}\``);
});

// Fired when the queue ends
client.lavashark.on('queueEnd', (player) => {
    const channel = client.channels.cache.get(player.textChannelId);
    channel.send(`Queue ended`);
    player.destroy();
});

// This event is needed to catch any errors that occur on LavaShark
client.lavashark.on('error', (node, err) => {
    console.error('[LavaShark]', `Error on node ${node.identifier}`, err.message);
});


// -- Client events --

client.on('clientReady', () => {
    console.log('Ready!');

    // Starts the lavashark & connects to all lavalink nodes
    client.lavashark.start(client.user.id);
});

// -- REQUIRED --
client.on('raw', (packet) => client.lavashark.handleVoiceUpdate(packet));

```

### Command configuration  

```js
client.on('messageCreate', async message => {
    if (message.author.bot) return;
    if (message.content.indexOf(prefix) !== 0) return;


    const args = message.content.slice(prefix.length).trim().split(/ +/g);
    const command = args.shift().toLowerCase();

    if (!message.member.voice.channel)
        return message.reply('❌ | You are not connected to an audio channel.');

    if (message.guild.members.me.voice.channel && message.member.voice.channelId !== message.guild.members.me.voice.channelId)
        return message.reply('❌ | You are not on the same audio channel as me.');


    console.log('--', command);

    if (command === 'play') {
        const track = args[0];

        const res = await client.lavashark.search(track);

        /**
         * search loadType: playlist, search, track, empty, error
         */

        if (res.loadType === "error") {
            console.log(`Search Error: ${res.exception.message}`);
            return message.reply('❌ | Not found music.');
        }
        else if (res.loadType === "empty") {
            console.log(`Search Error: No matches (empty)`);
            return message.reply('❌ | No matches.');
        }

        // Creates the audio player
        const player = client.lavashark.createPlayer({
            guildId: message.guild.id,
            voiceChannelId: message.member.voice.channelId,
            textChannelId: message.channel.id,
            selfDeaf: true
        });

        try {
            await player.connect(); // Connects to the voice channel
        } catch (error) {
            console.log(error);
            return message.reply({ content: `❌ | I can't join audio channel.`, allowedMentions: { repliedUser: false } });
        }

        if (res.loadType === 'playlist') {
            player.addTracks(res.tracks, message.author);

            message.reply(`Playlist \`${res.playlistInfo.name}\` loaded!`);
        }
        else {
            const track = res.tracks[0];
            player.addTracks(res.tracks[0], message.author);
            message.reply(`Added \`${track.title}\``);
        }

        if (!player.playing) await player.play();
    }
});
```

### LavaDSPX Plugin filters

LavaShark provides explicit helpers for the filters from [LavaDSPX-Plugin](https://github.com/Devoxin/LavaDSPX-Plugin). Install the plugin on your Lavalink node first, by adding it to `lavalink.plugins` in [`application.yml`](server-config.md):

```yaml
lavalink:
  plugins:
    - dependency: com.github.Devoxin:LavaDSPX-Plugin:{VERSION}
      repository: https://jitpack.io
```

The plugin filter names are different from Lavalink's built-in filters. In particular, LavaDSPX uses `low-pass` and `high-pass`, while Lavalink's built-in low-pass filter is `lowPass`.

```ts
await player.filters
    .setLavaDSPXNormalization({ maxAmplitude: 0.5, adaptive: true })
    .setLavaDSPXEcho({ echoLength: 0.3, decay: 0.5 })
    .setLavaDSPXHighPass({ cutoffFrequency: 80, boostFactor: 1.0 })
    .setLavaDSPXLowPass({ cutoffFrequency: 16000, boostFactor: 1.0 })
    .apply();
```

The resulting Lavalink player update contains:

```json
{
  "filters": {
    "pluginFilters": {
      "normalization": { "maxAmplitude": 0.5, "adaptive": true },
      "echo": { "echoLength": 0.3, "decay": 0.5 },
      "high-pass": { "cutoffFrequency": 80, "boostFactor": 1.0 },
      "low-pass": { "cutoffFrequency": 16000, "boostFactor": 1.0 }
    }
  }
}
```
