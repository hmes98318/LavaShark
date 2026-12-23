import LavaShark from "./lib/LavaShark";
import Node, { NodeState } from "./lib/Node";
import Player, { ConnectionState, RepeatMode } from "./lib/Player";
import Track from "./lib/queue/Track";
import RESTError from "./lib/rest/RESTError";
import { AbstractExternalSource } from "./lib/sources/AbstractExternalSource";
import Filters from "./lib/Filters";

import { version } from "../package.json";

const VERSION = version;


export {
    AbstractExternalSource,
    ConnectionState,
    Filters,
    LavaShark,
    Node,
    NodeState,
    Player,
    RESTError,
    RepeatMode,
    Track,
    VERSION
};