import LavaShark from './LavaShark';
import Node, { NodeState } from './Node';
import { Queue } from './queue/Queue';
import Track from './queue/Track';
import UnresolvedTrack from './queue/UnresolvedTrack';
import ResolveError from './queue/ResolveError';
import RESTError from './rest/RESTError';
import Filters from './Filters';

import type { User } from 'discord.js';
import type {
    PlayerOptions,
    PlayerState,
    PlayOptions,
    TrackEndReason,
    TrackExceptionEvent,
    UpdatePlayerOptions,
    VoiceState
} from '../@types';


const DEFAULT_VOLUME = 100;
const MAX_VOLUME = 500;

export enum ConnectionState {
    CONNECTING,
    CONNECTED,
    DISCONNECTED
}

/**
 * The queue repeat mode. This can be one of:
 * - OFF
 * - TRACK
 * - QUEUE
 */
export enum RepeatMode {
    OFF,
    TRACK,
    QUEUE
}

export default class Player {
    public readonly guildId: string;
    /** The audio filters of this player */
    public readonly filters: Filters;

    /** The node that plays for this player, `null` until one is assigned and after `destroy()` */
    public node: Node | null;

    public voiceChannelId: string;
    public textChannelId?: string | null;

    public selfDeaf?: boolean;
    public selfMute?: boolean;

    /** The track the player is on. It is kept when the node could not be reached to play it. */
    public current: Track | null;
    /** The tracks that play after the current one */
    public queue: Queue;

    public repeatMode: RepeatMode;

    /** The position in the current track when the node last reported it or the player changed it, in milliseconds */
    public position: number;

    /** Whether the node is playing a track, a paused one included */
    public playing: boolean;
    public paused: boolean;

    /** The state of the voice connection */
    public state: ConnectionState;
    /** The voice details from Discord that the node connects with */
    public voiceState: VoiceState;

    /** Whether a track that already started is being given to a node again */
    public moving: boolean;

    private positionTimestamp: number;
    /** Whether the position stands still until the node reports it again */
    private positionHeld: boolean;
    /** How fast the node goes through the track, which a timescale filter changes */
    private playbackRate: number;
    /** A place in the track and the position the node counts there; it counts the time it has played */
    private anchor: { track: number, node: number };
    /** When the track the node plays is to end, if `play()` was told */
    private endTime?: number;
    private currentVolume: number;
    private readonly lavashark: LavaShark;

    /** The track whose playback ended last: Lavalink can report its exception after its end */
    private endedTrack: Track | null;
    /** The track that is not played again: Lavalink raised an exception for it, or the player was stopped */
    private discardedTrack: Track | null;
    /** The track `skip()` moves past, which a repeating queue still takes back */
    private skippedTrack: Track | null;
    /** The queued tracks `skip()` passed over, which a repeating queue takes back at the end of the track */
    private skippedOver: Array<Track | UnresolvedTrack>;
    /** The move to a track that is in progress */
    private advancing: Promise<void> | null;
    private destroyed: boolean;

    static checkOptions(options: PlayerOptions) {
        if (!options.guildId) throw new TypeError('You must provide a guildId.');
        if (typeof options.guildId !== 'string') throw new TypeError('guildId must be a string.');
        if (!options.voiceChannelId) throw new TypeError('You must provide a voiceChannelId.');
        if (typeof options.voiceChannelId !== 'string') throw new TypeError('voiceChannelId must be a string.');
        if (options.textChannelId && typeof options.textChannelId !== 'string') throw new TypeError('textChannelId must be a string.');
        if (options.selfDeaf && typeof options.selfDeaf !== 'boolean') throw new TypeError('selfDeaf must be a boolean.');
        if (options.selfMute && typeof options.selfMute !== 'boolean') throw new TypeError('selfMute must be a boolean.');
        if (options.queue && !(options.queue instanceof Queue)) throw new TypeError('Queue must extend Queue.');
    }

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
    constructor(lavashark: LavaShark, options: PlayerOptions) {
        Player.checkOptions(options);

        this.lavashark = lavashark;
        this.guildId = options.guildId;

        this.filters = new Filters(this);

        this.voiceChannelId = options.voiceChannelId;
        this.textChannelId = options.textChannelId ?? null;

        this.selfDeaf = options.selfDeaf ?? false;
        this.selfMute = options.selfMute ?? false;

        this.node = null;
        this.current = null;
        this.queue = options.queue ?? new Queue();

        this.repeatMode = RepeatMode.OFF;

        this.position = 0;
        this.positionTimestamp = 0;
        this.positionHeld = false;
        this.playbackRate = 1;
        this.anchor = { track: 0, node: 0 };
        this.currentVolume = DEFAULT_VOLUME;

        this.playing = false;
        this.paused = false;

        this.moving = false;

        this.endedTrack = null;
        this.discardedTrack = null;
        this.skippedTrack = null;
        this.skippedOver = [];
        this.advancing = null;
        this.destroyed = false;

        this.state = ConnectionState.DISCONNECTED;
        this.voiceState = {};

        this.lavashark.emit('debug', `Player created for guild ${this.guildId}`);
        this.assignNode().catch((error: Error) => {
            // `connect` and `play` ask again and report the failure to their caller
            this.lavashark.emit('debug', `No node for player ${this.guildId} yet: ${error.message}`);
        });

        this.lavashark.emit('playerCreate', this);
    }

    /**
     * Gets the position in the track now, counting the time since `position` was taken
     */
    get exactPosition(): number {
        if (this.paused || !this.playing || this.positionHeld) return this.position;

        const position = Math.round(this.position + (Date.now() - this.positionTimestamp) * this.playbackRate);

        // A live stream has no end to stop at
        return this.current?.isStream ? position : Math.min(this.current?.duration.value ?? 0, position);
    }

    /**
     * Gets the volume of the player, in percentage
     */
    get volume(): number {
        return this.currentVolume;
    }

    /**
     * Assigns a Node to this player
     * @private
     */
    private async assignNode() {
        const node = await this.lavashark.bestNode();

        // `destroy()` may have been called while the node was looked for
        if (this.destroyed) return;

        this.node = node;
        this.lavashark.emit('debug', `Assigned node ${node.identifier} to player ${this.guildId}`);
    }

    /**
     * Adds one or more tracks to the queue
     * @param {Track | UnresolvedTrack | Array<Track | UnresolvedTrack>} tracks - The track(s) to add to the queue
     * @param requester - The requester of the track(s)
     */
    public addTracks(tracks: Track | UnresolvedTrack | Array<Track | UnresolvedTrack>, requester: User) {
        for (const track of Array.isArray(tracks) ? tracks : [tracks]) {
            track.setRequester(requester);
            this.queue.add(track);
        }

        this.lavashark.emit('trackAdd', this, tracks);
    }


    /**
     * Connects to the voice channel
     * @throws {Error} If the player is destroyed, or no node is connected
     */
    public async connect() {
        if (this.state !== ConnectionState.DISCONNECTED) return;

        if (!this.voiceChannelId) {
            throw new Error('No voice channel id provided');
        }

        this.lavashark.emit('debug', `Connecting player ${this.guildId} to voice channel ${this.voiceChannelId}`);

        if (this.node === null) {
            await this.assignNode();
        }

        // Joining would leave the bot in the channel with no player, or take over from its successor
        if (this.destroyed) throw new Error('The player is destroyed.');

        this.state = ConnectionState.CONNECTING;
        this.sendVoiceState();

        this.lavashark.emit('playerConnect', this);
    }

    /**
     * Disconnects from the voice channel
     */
    public disconnect() {
        // A destroyed player has left already, and the guild may have a new one by now
        if (this.destroyed) return;

        this.lavashark.sendWS(this.guildId, {
            op: 4,
            d: {
                guild_id: this.guildId,
                channel_id: null
            }
        });

        this.voiceState = {};

        this.state = ConnectionState.DISCONNECTED;

        this.lavashark.emit('debug', `Player ${this.guildId} disconnected from voice channel`);
    }

    /**
     * Takes note that Discord removed the player from its voice channel
     * @inner
     */
    public handleVoiceLeave(): void {
        // `disconnect()` forgets the voice session first, so a leave that was asked for ends here
        if (!this.voiceState.sessionId) return;

        this.voiceState = {};
        this.state = ConnectionState.DISCONNECTED;

        this.lavashark.emit('playerVoiceLeave', this, this.voiceChannelId);
    }

    /**
     * Leaves the voice channel and joins it again. For a voice session that Discord ended:
     * joining the channel the bot is still in does not hand out new voice details.
     * @inner
     */
    public async rejoin(): Promise<void> {
        this.disconnect();
        await this.connect();
    }

    /**
     * Destroys the player. It is gone when this returns; the promise is for the node to have dropped it too.
     * Does nothing when the player is destroyed already.
     * @returns {Promise<void>} Never rejects, a node that cannot be told is reported with `error`
     */
    public destroy(): Promise<void> {
        if (this.destroyed) return Promise.resolve();

        this.disconnect();
        this.destroyed = true;

        const node = this.node;

        const dropped = node?.rest.destroyPlayer(this.guildId)
            .catch((error) => {
                this.lavashark.reportFailure(node, `Failed to destroy player ${this.guildId} on node "${node.identifier}"`, error);
            });

        this.node = null;
        this.lavashark.players.delete(this.guildId);

        this.lavashark.emit('playerDestroy', this);
        this.lavashark.emit('debug', `Player ${this.guildId} destroyed`);

        return dropped ?? Promise.resolve();
    }

    /**
     * @param {Node} node - The target node to move the player
     */
    public async moveNode(node: Node) {
        if (!node) throw new TypeError('You must provide a Node instance.');
        if (node.state !== NodeState.CONNECTED) throw new Error('The provided node is not connected.');
        if (this.node === node) return;

        this.lavashark.emit('debug', `Moving player ${this.guildId} from node ${this.node?.identifier ?? 'None'} to node ${node.identifier}`);

        this.moving = true;

        // The old node reports the end of the track when its player is destroyed. Node ignores the events of players
        // that are not assigned to it, so the new node has to be assigned first, otherwise the track would be dropped.
        const previousNode = this.node;
        this.node = node;

        try {
            await previousNode?.rest.destroyPlayer(this.guildId);
        } catch (error) {
            // The old node may be unreachable, which can be the reason for moving the player.
            this.lavashark.emit('debug', `Failed to destroy player ${this.guildId} on node ${previousNode?.identifier}: ${error instanceof Error ? error.message : String(error)}`);
        }

        await this.restore();
    }

    /**
     * Gives the voice connection and the playback of this player to its node, which has none of them
     * @inner
     */
    public async restore(): Promise<void> {
        // A request that is still unanswered decides which track is the current one
        await this.advancing?.catch(() => { });

        if (this.node === null || this.destroyed) return;

        // Set before the first request: the node can report the start of the track before it answers
        const track = this.current;
        this.moving = track !== null && this.playing;

        try {
            if (this.voiceState.sessionId && this.voiceState.event) {
                this.state = ConnectionState.CONNECTING;

                await this.sendVoiceUpdate();
            }

            // The node starts with a fresh player, so the volume and filters are restored together with the track.
            const update: UpdatePlayerOptions = { volume: this.volume };

            if (this.filters.enabled) {
                update.filters = this.filters.payload;
            }
            this.playbackRate = this.filters.enabled ? this.filters.playbackRate : 1;

            if (track) {
                update.track = { encoded: track.encoded };
                if (this.endTime !== undefined) update.endTime = this.endTime;
                // A track that never started has no position, and a live stream none to return to
                update.position = this.playing && !track.isStream ? this.exactPosition : 0;

                if (this.paused) update.paused = true;

                this.startPosition(update.position);
            }

            await this.node.rest.updatePlayer(this.guildId, update);
        } catch (error) {
            // No track start follows, so the next one is not to be taken for the restored track
            this.moving = false;
            throw error;
        }

        if (track) this.playing = true;
    }

    /**
     * Gets the latency between lavalink client & node
     * @returns {Promise<Number>} - In milliseconds
     */
    public async ping(): Promise<number> {
        if (this.node === null || this.state !== ConnectionState.CONNECTED) return -1;

        try {
            const startTime = Date.now();
            await this.node.getVersion();

            return Date.now() - startTime;
        } catch (_) {
            return -1;
        }
    }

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
    public async play(options?: PlayOptions): Promise<void> {
        if (!this.advancing && !this.current && this.queue.size === 0) {
            throw new Error('The queue is empty!');
        }

        await this.advance(this.current, options);
    }

    /**
     * Prioritizes playing a new track
     * @param {Track | UnresolvedTrack} track - The track to prioritize
     */
    public async prioritizePlay(track: Track | UnresolvedTrack, requester: User) {
        track.setRequester(requester);
        const inserted = this.queue.insert(0, track);

        if (!inserted) {
            throw new Error('Failed to insert track at the front of the queue');
        }


        if (this.playing && this.current) {
            // A repeating queue takes the interrupted track back by itself
            if (this.repeatMode !== RepeatMode.QUEUE) this.queue.add(this.current);
            return await this.skip();
        }
        else {
            await this.play();
            return true;
        }
    }

    /**
     * Pause or unpause the player
     * @param {Boolean} [state=true] - Whether to pause or unpause the player
     */
    public async pause(state: boolean = true) {
        if (typeof state !== 'boolean') {
            throw new TypeError('State must be a boolean');
        }
        if (this.node === null) {
            throw new Error('Assertion failed. The player does not have a node.');
        }
        if (!this.playing) {
            return false;
        }


        // Taken before the state changes: the time spent paused does not move the track
        const position = this.exactPosition;

        await this.node.rest.updatePlayer(this.guildId, {
            paused: state
        });

        this.setPosition(position);
        this.paused = state;

        return true;
    }

    /**
     * Resume the player
     */
    public async resume() {
        return await this.pause(false);
    }

    /**
     * Skips the current playing track, also when it is being repeated. A repeating queue takes it back.
     * @param {Number} [amount=1] - The amount of tracks to skip, the playing one included
     * @returns {Promise<boolean>} `false` if nothing is playing or the node did not accept it
     * @throws {TypeError} If the amount is not an integer
     * @throws {RangeError} If the amount is less than 1
     */
    public async skip(amount: number = 1): Promise<boolean> {
        if (!Number.isInteger(amount)) throw new TypeError(`Amount must be an integer, received ${amount}.`);
        if (amount < 1) throw new RangeError(`Amount must be at least 1, received ${amount}.`);

        if (!this.playing) return false;

        // The playing track is the first one skipped, the rest come from the queue. They leave it before
        // the request, because the node can report the end of the track before it answers.
        const skipped = this.queue.tracks.slice(0, amount - 1);
        this.queue.skipNTracks(amount - 1);
        this.skippedOver.push(...skipped);

        this.skippedTrack = this.current;

        const isSkipped = await this.endTrack();

        if (!isSkipped) {
            this.skippedTrack = null;

            // Unless the end of the track was reported all the same, which has dealt with them
            if (skipped.every(track => this.skippedOver.includes(track))) {
                this.queue.tracks.unshift(...skipped);
                this.skippedOver = this.skippedOver.filter(track => !skipped.includes(track));
            }
        }

        return isSkipped;
    }

    /**
     * Stops the playback: clears the queue and ends the current track, which is not repeated.
     * `queueEnd` follows, and the repeat mode is kept.
     * @returns {Promise<boolean>} `false` if nothing is playing or the node did not accept it
     */
    public async stop(): Promise<boolean> {
        this.queue.clear();
        this.skippedOver = [];
        // Also for a track that ends right now, so that it is not repeated
        this.discardedTrack = this.current;

        // A move that is in progress decides which track has to be ended
        while (this.advancing) {
            await this.advancing.catch(() => { });
        }

        if (!this.playing) {
            // A track kept because the node could not be reached is not brought back by `play()`
            this.current = null;
            return false;
        }

        this.discardedTrack = this.current;

        const isStopped = await this.endTrack();

        if (!isStopped) this.discardedTrack = null;

        return isStopped;
    }

    /**
     * Seek to a specific position in the track. A live stream and a track that cannot be sought are left alone.
     * @param {Number} position - The position to seek, in milliseconds
     */
    public async seek(position: number) {
        if (!this.playing || !this.current || !this.current.isSeekable || this.current.isStream) return;
        if (typeof position !== 'number' || Number.isNaN(position)) {
            throw new TypeError('Position must be a number');
        }

        // Past the end the track is over, the same as if it had played to there
        if (position > this.current.duration.value) {
            await this.endTrack();
            return;
        }

        await this.node?.rest.updatePlayer(this.guildId, {
            position
        });

        this.startPosition(position);
    }

    /**
     * Sets the volume of the player
     * @param {Number} volume - The volume to set, an integer in the range [0, 500]
     * @throws {TypeError} If the volume is not an integer
     * @throws {RangeError} If the volume is outside the range [0, 500]
     * @throws {Error} If the player does not have a node
     */
    public async setVolume(volume: number): Promise<void> {
        if (!Number.isInteger(volume)) throw new TypeError(`Volume must be an integer, received ${volume}.`);
        if (volume < 0 || volume > MAX_VOLUME) throw new RangeError(`Volume must be between 0 and ${MAX_VOLUME}, received ${volume}.`);
        if (this.node === null) throw new Error('Assertion failed. The player does not have a node.');

        await this.node.rest.updatePlayer(this.guildId, { volume });

        this.currentVolume = volume;
    }

    /**
     * Set repeat mode for this queue
     * @param {RepeatMode} mode - The repeat mode to apply
     */
    public setRepeatMode(mode: RepeatMode) {
        switch (mode) {
            case RepeatMode.OFF:
            case RepeatMode.TRACK:
            case RepeatMode.QUEUE: {
                this.repeatMode = mode;
                break;
            }
            default: {
                throw new TypeError('Invalid RepeatMode parameter.');
            }
        }
    }

    /**
     * Repeats or moves past the track that Lavalink reports the end of
     * @inner
     * @param {TrackEndReason} reason - Why the track ended
     */
    public handleTrackEnd(reason: TrackEndReason): void {
        // Another track took over the player. It reports its own start and end, and by now
        // `current` already is that track, so there is nothing to poll or to requeue.
        if (reason === 'replaced') return;

        this.playing = false;

        this.endedTrack = this.current;

        if (this.current) {
            this.lavashark.emit('trackEnd', this, this.current, reason);
        }

        // Read after the event, so that a listener can still stop the player
        const isRepeatable = reason !== 'loadFailed' && reason !== 'cleanup' && this.current !== this.discardedTrack;

        let repeated: Track | null = null;

        if (isRepeatable && this.current) {
            if (this.repeatMode === RepeatMode.QUEUE) this.queue.add(this.current);
            // `stopped` is also how a seek past the end finishes a track, so a skip is remembered instead
            else if (this.repeatMode === RepeatMode.TRACK && this.current !== this.skippedTrack) repeated = this.current;
        }

        // They follow the track that was playing, the order they would have been played in
        if (this.repeatMode === RepeatMode.QUEUE) {
            for (const track of this.skippedOver) this.queue.add(track);
        }

        this.skippedTrack = null;
        this.skippedOver = [];

        this.moveOn(repeated).catch((error) => this.reportError(error));
    }

    /**
     * Reports the track of an exception Lavalink raised, and keeps it from being repeated.
     * Lavalink ends the track by itself, and can report that end before the exception.
     * @inner
     * @param {TrackExceptionEvent} event - The event of Lavalink
     */
    public handleTrackException(event: TrackExceptionEvent): void {
        const known = [this.current, this.endedTrack].find(it => it?.encoded === event.track.encoded);
        const track = known ?? new Track(event.track);
        const hasEnded = track !== this.current || (track === this.endedTrack && !this.playing);

        if (!hasEnded) {
            this.discardedTrack = track;
        }
        else if (this.repeatMode === RepeatMode.QUEUE) {
            // Its end was taken for a normal one, which put it back into the queue
            const index = this.queue.tracks.indexOf(track);

            if (index >= 0) this.queue.remove(index);
        }

        this.lavashark.emit('trackException', this, track, event.exception);

        // A paused player does not end the track by itself
        if (!hasEnded && this.paused) {
            this.node?.rest.updatePlayer(this.guildId, { track: { encoded: null } })
                .catch((error) => this.reportError(error));
        }
    }

    /** Moves on after the end of a track */
    private async moveOn(repeated: Track | null): Promise<void> {
        // Lavalink can report the end of a track before it has answered the request that started it.
        // That request is another move, whose own caller handles its error.
        await this.advancing?.catch(() => { });
        await this.advance(repeated);
    }

    private advance(track: Track | null, options?: PlayOptions): Promise<void> {
        this.advancing ??= this.startNext(track, options).then(
            (isStarted) => {
                this.advancing = null;

                if (!isStarted && !this.destroyed) {
                    this.lavashark.emit('queueEnd', this);
                }
            },
            (error) => {
                this.advancing = null;
                throw error;
            }
        );

        return this.advancing;
    }

    /**
     * Sends `track`, or else the next track of the queue, until the node accepts one
     * @returns {Promise<boolean>} `false` when no track is left
     */
    private async startNext(track: Track | null, options?: PlayOptions): Promise<boolean> {
        let candidate = track;

        while (!this.destroyed) {
            if (!candidate) {
                const next = this.queue.poll();

                if (!next) {
                    this.current = null;
                    this.playing = false;
                    this.startPosition(0);
                    return false;
                }

                if (next instanceof UnresolvedTrack) {
                    try {
                        candidate = await next.build();
                    } catch (error) {
                        if (!(error instanceof ResolveError)) {
                            // The search itself failed, so the track may well exist
                            this.queue.insert(0, next);
                            this.current = null;
                            throw error;
                        }

                        this.lavashark.emit('trackException', this, next, { message: error.message, severity: 'common', cause: '' });
                        continue;
                    }

                    if (this.destroyed) break;
                }
                else {
                    candidate = next;
                }
            }

            this.current = candidate;

            try {
                await this.send(candidate, options);
                return true;
            } catch (error) {
                // The node or the session failed, so the track is kept as the current one
                if (!(error instanceof RESTError && error.isRefusal)) throw error;

                this.lavashark.emit('trackException', this, candidate, { message: 'Lavalink refused the track', severity: 'fault', cause: error.message });

                // The options belong to the refused track
                candidate = null;
                options = undefined;
            }
        }

        return false;
    }

    /** Asks the node to play a track, replacing the one it plays */
    private async send(track: Track, options?: PlayOptions): Promise<void> {
        if (this.node === null) {
            await this.assignNode();
        }

        const update: UpdatePlayerOptions = {
            track: { encoded: track.encoded },
            position: options?.startTime ?? 0
        };

        if (options?.endTime !== undefined) update.endTime = options.endTime;
        if (options?.paused !== undefined) update.paused = options.paused;
        if (options?.noReplace) update.noReplace = true;

        this.discardedTrack = null;
        this.skippedTrack = null;
        // Before the request: the node may report on the new track before it answers
        if (!options?.noReplace) {
            this.startPosition(options?.startTime ?? 0);
            this.endTime = options?.endTime;
        }

        await this.node?.rest.updatePlayer(this.guildId, update);

        this.playing = true;

        // Lavalink starts a new track unpaused unless told otherwise
        if (!options?.noReplace) this.paused = options?.paused ?? false;
    }

    private setPosition(position: number): void {
        // The node takes whole milliseconds only
        this.position = Math.round(position);
        this.positionTimestamp = Date.now();
        this.positionHeld = false;
    }

    /** The node starts to play at `position` of the track, and counts from there */
    private startPosition(position: number): void {
        this.anchor = { track: position, node: position };
        this.setPosition(position);
    }

    /**
     * Stops counting the position, for a node that can no longer be heard from: what it played last is
     * not known, and the time until the player is restored must not be skipped
     * @inner
     */
    public holdPosition(): void {
        this.setPosition(this.exactPosition);
        this.positionHeld = true;
    }

    /**
     * Takes note of the speed that the filters the node was just given play the track at
     * @inner
     */
    public setPlaybackRate(playbackRate: number): void {
        const position = this.exactPosition;

        this.anchor = { track: position, node: this.anchor.node + (position - this.anchor.track) / this.playbackRate };
        this.playbackRate = playbackRate;
        this.setPosition(position);
    }

    /**
     * Asks the node to end its track, which it then reports with a track end event
     * @returns {Promise<boolean>} Whether the node accepted it
     */
    private async endTrack(): Promise<boolean> {
        try {
            await this.node?.rest.updatePlayer(this.guildId, {
                track: { encoded: null }
            });

            return true;
        } catch (_) {
            return false;
        }
    }

    private reportError(error: unknown): void {
        const failure = error instanceof Error ? error : new Error(String(error));

        // The `error` event names a node
        if (!this.node) {
            this.lavashark.emit('debug', `Player ${this.guildId} has no node: ${failure.message}`);
            return;
        }

        this.lavashark.emit('error', this.node, failure);
    }

    /**
     * Sends a voice state update payload to the discord gateway
     * @private
     */
    private sendVoiceState() {
        this.lavashark.sendWS(this.guildId, {
            op: 4,
            d: {
                guild_id: this.guildId,
                channel_id: this.voiceChannelId,
                self_mute: this.selfMute,
                self_deaf: this.selfDeaf
            }
        });

        this.lavashark.emit('debug', `Sent voiceStateUpdate to discord gateway for player ${this.guildId}. Channel: ${this.voiceChannelId}. Self mute: ${this.selfMute}. Self deaf: ${this.selfDeaf}`);
    }

    /**
     * Sets the bot's self deaf state
     * @param state - Whether to self deaf or not
     */
    public setSelfDeaf(state: boolean) {
        if (typeof state !== 'boolean') throw new TypeError('state must be a boolean');

        if (this.selfDeaf === state) return;

        this.selfDeaf = state;
        // A player that is not in a channel sends it when it joins
        if (this.state !== ConnectionState.DISCONNECTED) this.sendVoiceState();
    }

    /**
     * Sets the bot's self mute state
     * @param {Boolean} state - Whether to self mute or not
     */
    public setSelfMute(state: boolean) {
        if (typeof state !== 'boolean') throw new TypeError('state must be a boolean');

        if (this.selfMute === state) return;

        this.selfMute = state;
        // A player that is not in a channel sends it when it joins
        if (this.state !== ConnectionState.DISCONNECTED) this.sendVoiceState();
    }

    /**
     * Sets the player voice channel and joins it
     * @param {String} channelId - The voice channel id
     * @throws {Error} If no node is connected
     */
    public async setVoiceChannel(channelId: string): Promise<void> {
        if (!channelId || typeof channelId !== 'string') throw new TypeError('Voice channel id must be a string.');
        if (this.voiceChannelId === channelId) return;

        this.voiceChannelId = channelId;
        this.state = ConnectionState.DISCONNECTED;
        await this.connect();
    }

    public async sendVoiceUpdate() {
        if (this.node === null) {
            await this.assignNode();
        }

        const { sessionId, event } = this.voiceState;

        // The player left its channel, or Discord has not sent all the details yet
        if (!sessionId || !event) return;

        this.state = ConnectionState.CONNECTED;

        await this.node?.rest.updatePlayer(this.guildId, {
            voice: {
                sessionId,
                token: event.token,
                endpoint: event.endpoint,
                channelId: this.voiceChannelId
            }
        });

        this.lavashark.emit('debug', `Sent voiceUpdate to lavalink node for player ${this.guildId}.`);
    }

    /**
     * Sends the voice details to the node again, for the events that no caller waits on
     * @inner
     */
    public refreshVoice(): void {
        this.sendVoiceUpdate().catch((error) => this.reportError(error));
    }

    /**
     * Update player state
     * @inner
     * @param state - playerUpdate event
     */
    public update(state: PlayerState): void {
        // Timed by this machine: the `time` of the node is by its clock, which may be off
        if ('position' in state) {
            const position = this.anchor.track + ((state.position ?? 0) - this.anchor.node) * this.playbackRate;

            // A report from before a seek can be behind the place the node starts from
            this.setPosition(Math.max(0, position));
        }

        if ('connected' in state) {
            this.state = state.connected ? ConnectionState.CONNECTED : ConnectionState.DISCONNECTED;
        }
    }
}
