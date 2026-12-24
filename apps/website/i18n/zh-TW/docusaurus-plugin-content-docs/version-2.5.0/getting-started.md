---
sidebar_position: 3
---

# 入門

這裡有一個使用 discord.js v14（14.22 或更高版本）的示例教程。如果你使用的是較早版本，請更新它。[discord.js 指南](https://discordjs.guide/) 提供了資源來幫助你進行更新過程。  

### 初始化 LavaShark 和 discord.js 函式庫

```js
const { Client, GatewayIntentBits } = require('discord.js');
const { LavaShark } = require('lavashark');

const TOKEN = 'your_token'; // Discord 機器人 token
const prefix = '-';         // 文字命令前綴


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

### 註冊事件

```js
// -- LavaShark 事件 --

// 當音軌開始播放時觸發
client.lavashark.on('trackStart', (player, track) => {
    const channel = client.channels.cache.get(player.textChannelId);
    channel.send(`Now playing \`${track.title}\``);
});

// 當隊列結束時觸發
client.lavashark.on('queueEnd', (player) => {
    const channel = client.channels.cache.get(player.textChannelId);
    channel.send(`Queue ended`);
    player.destroy();
});

// 此事件用於捕捉 LavaShark 上發生的任何錯誤
client.lavashark.on('error', (node, err) => {
    console.error('[LavaShark]', `Error on node ${node.identifier}`, err.message);
});


// -- Client 事件 --

client.on('clientReady', () => {
    console.log('Ready!');

    // 啟動 LavaShark 並連接到所有 lavalink 節點
    client.lavashark.start(client.user.id);
});

// -- 必需的 --
client.on('raw', (packet) => client.lavashark.handleVoiceUpdate(packet));

```

### 命令配置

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

### LavaDSPX 外掛濾鏡

LavaShark 為 [LavaDSPX-Plugin](https://github.com/Devoxin/LavaDSPX-Plugin) 的濾鏡提供專用方法。請先在你的 Lavalink 節點安裝外掛，也就是加到 [`application.yml`](server-config.md) 的 `lavalink.plugins`：

```yaml
lavalink:
  plugins:
    - dependency: com.github.Devoxin:LavaDSPX-Plugin:{VERSION}
      repository: https://jitpack.io
```

外掛的濾鏡名稱和 Lavalink 內建濾鏡不同：LavaDSPX 使用 `low-pass` 和 `high-pass`，Lavalink 內建的低通濾鏡則是 `lowPass`。

```ts
await player.filters
    .setLavaDSPXNormalization({ maxAmplitude: 0.5, adaptive: true })
    .setLavaDSPXEcho({ echoLength: 0.3, decay: 0.5 })
    .setLavaDSPXHighPass({ cutoffFrequency: 80, boostFactor: 1.0 })
    .setLavaDSPXLowPass({ cutoffFrequency: 16000, boostFactor: 1.0 })
    .apply();
```

送給 Lavalink 的播放器更新內容如下：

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
