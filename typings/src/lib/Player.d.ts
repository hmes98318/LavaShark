import LavaShark from './LavaShark';
import Node from './Node';
import { Queue } from './queue/Queue';
import Track from './queue/Track';
import UnresolvedTrack from './queue/UnresolvedTrack';
import Filters from './Filters';
import type { User } from 'discord.js';
import type { PlayerOptions, PlayerState, PlayOptions, TrackEndReason, TrackExceptionEvent, VoiceState } from '../@types';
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
    /** The audio filters of this player */
    readonly filters: Filters;
    /** The node that plays for this player, `null` until one is assigned and after `destroy()` */
    node: Node | null;
    voiceChannelId: string;
    textChannelId?: string | null;
    selfDeaf?: boolean;
    selfMute?: boolean;
    /** The track the player is on. It is kept when the node could not be reached to play it. */
    current: Track | null;
    /** The tracks that play after the current one */
    queue: Queue;
    repeatMode: RepeatMode;
    /** The position in the current track when the node last reported it or the player changed it, in milliseconds */
    position: number;
    /** Whether the node is playing a track, a paused one included */
    playing: boolean;
    paused: boolean;
    /** The state of the voice connection */
    state: ConnectionState;
    /** The voice details from Discord that the node connects with */
    voiceState: VoiceState;
    /** Whether a track that already started is being given to a node again */
    moving: boolean;
    private positionTimestamp;
    /** Whether the position stands still until the node reports it again */
    private positionHeld;
    /** How fast the node goes through the track, which a timescale filter changes */
    private playbackRate;
    /** A place in the track and the position the node counts there; it counts the time it has played */
    private anchor;
    /** When the track the node plays is to end, if `play()` was told */
    private endTime?;
    private currentVolume;
    private readonly lavashark;
    /** The track whose playback ended last: Lavalink can report its exception after its end */
    private endedTrack;
    /** The track that is not played again: Lavalink raised an exception for it, or the player was stopped */
    private discardedTrack;
    /** The track `skip()` moves past, which a repeating queue still takes back */
    private skippedTrack;
    /** The queued tracks `skip()` passed over, which a repeating queue takes back at the end of the track */
    private skippedOver;
    /** The move to a track that is in progress */
    private advancing;
    private destroyed;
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
     * Gets the position in the track now, counting the time since `position` was taken
     */
    get exactPosition(): number;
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
     * @throws {Error} If the player is destroyed, or no node is connected
     */
    connect(): Promise<void>;
    /**
     * Disconnects from the voice channel
     */
    disconnect(): void;
    /**
     * Takes note that Discord removed the player from its voice channel
     * @inner
     */
    handleVoiceLeave(): void;
    /**
     * Leaves the voice channel and joins it again. For a voice session that Discord ended:
     * joining the channel the bot is still in does not hand out new voice details.
     * @inner
     */
    rejoin(): Promise<void>;
    /**
     * Destroys the player. It is gone when this returns; the promise is for the node to have dropped it too.
     * Does nothing when the player is destroyed already.
     * @returns {Promise<void>} Never rejects, a node that cannot be told is reported with `error`
     */
    destroy(): Promise<void>;
    /**
     * @param {Node} node - The target node to move the player
     */
    moveNode(node: Node): Promise<void>;
    /**
     * Gives the voice connection and the playback of this player to its node, which has none of them
     * @inner
     */
    restore(): Promise<void>;
    /**
     * Gets the latency between lavalink client & node
     * @returns {Promise<Number>} - In milliseconds
     */
    ping(): Promise<number>;
    /**
     * Plays the current track, or the next one of the queue when there is none.
     * A queued track that cannot be resolved, or a track that Lavalink refuses, is reported with
     * `trackException` and the next one is tried; `queueEnd` follows when none is left.
     * A call made while the player is moving to a track joins that move.
     * @param {Object} [options] - Play options
     * @param {Number} [options.startTime] - Start time in milliseconds
     * @param {Number} [options.endTime] - End time in milliseconds
     * @param {Boolean} [options.paused] - Whether to start the track paused
     * @param {Boolean} [options.noReplace] - Whether to ignore operation if a track is already playing or paused
     * @throws {Error} If there is neither a current nor a queued track, or if the node cannot be reached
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
     * Skips the current playing track, also when it is being repeated. A repeating queue takes it back.
     * @param {Number} [amount=1] - The amount of tracks to skip, the playing one included
     * @returns {Promise<boolean>} `false` if nothing is playing or the node did not accept it
     * @throws {TypeError} If the amount is not an integer
     * @throws {RangeError} If the amount is less than 1
     */
    skip(amount?: number): Promise<boolean>;
    /**
     * Stops the playback: clears the queue and ends the current track, which is not repeated.
     * `queueEnd` follows, and the repeat mode is kept.
     * @returns {Promise<boolean>} `false` if nothing is playing or the node did not accept it
     */
    stop(): Promise<boolean>;
    /**
     * Seek to a specific position in the track. A live stream and a track that cannot be sought are left alone.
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
     * Repeats or moves past the track that Lavalink reports the end of
     * @inner
     * @param {TrackEndReason} reason - Why the track ended
     */
    handleTrackEnd(reason: TrackEndReason): void;
    /**
     * Reports the track of an exception Lavalink raised, and keeps it from being repeated.
     * Lavalink ends the track by itself, and can report that end before the exception.
     * @inner
     * @param {TrackExceptionEvent} event - The event of Lavalink
     */
    handleTrackException(event: TrackExceptionEvent): void;
    /** Moves on after the end of a track */
    private moveOn;
    private advance;
    /**
     * Sends `track`, or else the next track of the queue, until the node accepts one
     * @returns {Promise<boolean>} `false` when no track is left
     */
    private startNext;
    /** Asks the node to play a track, replacing the one it plays */
    private send;
    private setPosition;
    /** The node starts to play at `position` of the track, and counts from there */
    private startPosition;
    /**
     * Stops counting the position, for a node that can no longer be heard from: what it played last is
     * not known, and the time until the player is restored must not be skipped
     * @inner
     */
    holdPosition(): void;
    /**
     * Takes note of the speed that the filters the node was just given play the track at
     * @inner
     */
    setPlaybackRate(playbackRate: number): void;
    /**
     * Asks the node to end its track, which it then reports with a track end event
     * @returns {Promise<boolean>} Whether the node accepted it
     */
    private endTrack;
    private reportError;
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
     * Sets the player voice channel and joins it
     * @param {String} channelId - The voice channel id
     * @throws {Error} If no node is connected
     */
    setVoiceChannel(channelId: string): Promise<void>;
    sendVoiceUpdate(): Promise<void>;
    /**
     * Sends the voice details to the node again, for the events that no caller waits on
     * @inner
     */
    refreshVoice(): void;
    /**
     * Update player state
     * @inner
     * @param state - playerUpdate event
     */
    update(state: PlayerState): void;
}
