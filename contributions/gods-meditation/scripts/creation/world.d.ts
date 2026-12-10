export type RoomId = "lamp" | "film" | "bell" | "leaf";
export type TrackId = "library" | "workshop" | "greenhouse";
export type SeedName = "雨夜暖窗" | "海湾晨光" | "秋日铜声";
export type BuildingLevel = 0 | 1 | 2 | 3;
export type CommandType =
  | "undo"
  | "redo"
  | "visit"
  | "create"
  | "renew"
  | "remove"
  | "rotate"
  | "grow"
  | "image"
  | "music"
  | "building";

export interface RoomMeta {
  name: string;
  house: string;
  track: TrackId;
  object: string;
  surface: string;
  image: string;
}

export interface RoomState {
  style: number;
  image: string;
  music: string;
  turn: number;
}

export interface SceneState {
  rooms: Record<RoomId, RoomState>;
  buildings: Record<TrackId, BuildingLevel>;
  street: boolean;
  garden: boolean;
}

export interface WorldReceipt {
  id: string;
  signature: string;
}

export interface WorldState {
  id: string;
  seed: SeedName;
  revision: number;
  lastRoom: RoomId;
  scene: SceneState;
  past: SceneState[];
  future: SceneState[];
  receipts: WorldReceipt[];
  retired: string[];
}

export interface Command {
  worldId: string;
  id: string;
  revision: number;
  type: CommandType | string;
  room: RoomId | string;
  value?: unknown;
}

export const rooms: Record<RoomId, RoomMeta>;
export const seeds: readonly SeedName[];
export function createWorld(seed: SeedName | string, legacy?: number): WorldState;
export function edit(world: WorldState, command: Command): WorldState;
