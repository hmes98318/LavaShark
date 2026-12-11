import LavaShark from './LavaShark';
import Node from './Node';
import { Queue } from './queue/Queue';
import Track from './queue/Track';
import UnresolvedTrack from './queue/UnresolvedTrack';
import Filters from './Filters';
import type { User } from 'discord.js';
import type { PlayerOptions, PlayerState, PlayOptions, VoiceState } from '../@types';
export declare enum ConnectionState {
    CONNECTING = 0,
    CONNECTED = 1,
    DISCONNECTED = 2
}
/**
 * The queue repeat mode. This can be one of:
 * - OFF
 * - TRACK
 * - QUEUE
 */
export declare enum RepeatMode {
    OFF = 0,
    TRACK = 1,
    QUEUE = 2
}
export default class Player {
    readonly guildId: string;
    readonly filters: Filters;
    node: Node | null;
    voiceChannelId: string;
    textChannelId?: string | null;
    selfDeaf?: boolean;
    selfMute?: boolean;
    current: Track | null;
    queue: Queue;
    repeatMode: RepeatMode;
    position: number;
    playing: boolean;
    paused: boolean;
    state: ConnectionState;
    voiceState: VoiceState;
    moving: boolean;
    private positionTimestamp;
    private currentVolume;
    private readonly lavashark;
    static checkOptions(options: PlayerOptions): void;
    /**
     * Create a new Player instance
     * @param {LavaShark} lavashark - The lavashark instance
     * @param {object} options - The player options
     * @param {string} options.guildId - The guild id of this player
     * @param {string} options.voiceChannelId - The voice channel id of this player
     * @param {string} [options.textChannelId] - The text channel id of this player
     * @param {boolean} [options.selfMute] - Whether or not this player is muted
     * @param {boolean} [options.selfDeaf] - Whether or not this player is deafened
     * @param {Queue} [options.queue] - The queue for this player
     */
    constructor(lavashark: LavaShark, options: PlayerOptions);
    /**
     * Gets the exact track position based on the last playerUpdate packet
     */
    get exactPosition(): number;
    /**
     * Gets the queue duration in milliseconds
     * @deprecated - Use `queue.duration` instead
     */
    get queueDuration(): number;
    /**
     * Gets the volume of the player, in percentage
     */
    get volume(): number;
    /**
     * Assigns a Node to this player
     * @private
     */
    private assignNode;
    /**
     * Adds one or more tracks to the queue
     * @param {Track | UnresolvedTrack | Array<Track | UnresolvedTrack>} tracks - The track(s) to add to the queue
     * @param requester - The requester of the track(s)
     */
    addTracks(tracks: Track | UnresolvedTrack | Array<Track | UnresolvedTrack>, requester: User): void;
    /**
     * Connects to the voice channel
     */
    connect(): Promise<void>;
    /**
     * Disconnects from the voice channel
     */
    disconnect(): void;
    /**
     * Destroys the player
     */
    destroy(): void;
    /**
     * @param {Node} node - The target node to move the player
     */
    moveNode(node: Node): Promise<void>;
    /**
     * Gets the latency between lavalink client & node
     * @returns {Promise<Number>} - In milliseconds
     */
    ping(): Promise<number>;
    /**
     * Plays a track
     * @param {Object} [options] - Play options
     * @param {Number} [options.startTime] - Start time in milliseconds
     * @param {Number} [options.endTime] - End time in milliseconds
     * @param {Boolean} [options.noReplace] - Whether to ignore operation if a track is already playing or paused
     */
    play(options?: PlayOptions): Promise<void>;
    /**
     * Prioritizes playing a new track
     * @param {Track | UnresolvedTrack} track - The track to prioritize
     */
    prioritizePlay(track: Track | UnresolvedTrack, requester: User): Promise<boolean>;
    /**
     * Pause or unpause the player
     * @param {Boolean} [state=true] - Whether to pause or unpause the player
     */
    pause(state?: boolean): Promise<boolean>;
    /**
     * Resume the player
     */
    resume(): Promise<boolean>;
    /**
     * Skips the current playing track
     * @param {Number} [amount=1] - The amount of tracks to skip
     */
    skip(amount?: number): Promise<boolean>;
    /**
     * Seek to a specific position in the track
     * @param {Number} position - The position to seek, in milliseconds
     */
    seek(position: number): Promise<void>;
    /**
     * Sets the volume of the player
     * @param {Number} volume - The volume to set, an integer in the range [0, 500]
     * @throws {TypeError} If the volume is not an integer
     * @throws {RangeError} If the volume is outside the range [0, 500]
     * @throws {Error} If the player does not have a node
     */
    setVolume(volume: number): Promise<void>;
    /**
     * Set repeat mode for this queue
     * @param {RepeatMode} mode - The repeat mode to apply
     */
    setRepeatMode(mode: RepeatMode): void;
    /**
     * Sends a voice state update payload to the discord gateway
     * @private
     */
    private sendVoiceState;
    /**
     * Sets the bot's self deaf state
     * @param state - Whether to self deaf or not
     */
    setSelfDeaf(state: boolean): void;
    /**
     * Sets the bot's self mute state
     * @param {Boolean} state - Whether to self mute or not
     */
    setSelfMute(state: boolean): void;
    /**
     * Sets the player voice channel
     * @param {String} channelId - The voice channel id
     */
    setVoiceChannel(channelId: string): void;
    sendVoiceUpdate(): Promise<void>;
    /**
     * Update player state
     * @inner
     * @param state - playerUpdate event
     */
    update(state: PlayerState): void;
}
