import LavaShark from "./lib/LavaShark";
import Node, { NodeState } from "./lib/Node";
import Player, { ConnectionState, RepeatMode } from "./lib/Player";
import Track from "./lib/queue/Track";
import RESTError from "./lib/rest/RESTError";
import { AbstractExternalSource } from "./lib/sources/AbstractExternalSource";
import Filters from "./lib/Filters";
declare const VERSION: string;
export { AbstractExternalSource, ConnectionState, Filters, LavaShark, Node, NodeState, Player, RESTError, RepeatMode, Track, VERSION };
