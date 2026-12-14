import type { HandVisualStatus } from "./hand-visuals.js";

export declare const ISLAND_DEFAULT_SCALE: number;
export declare const ISLAND_MIN_SCALE: number;
export declare const ISLAND_MAX_SCALE: number;
export declare const ISLAND_NATIVE_WIDTH: number;
export declare const ISLAND_NATIVE_CENTER_Z: number;
export declare const ISLAND_WAIST_DISTANCE: number;

export declare function estimateIslandFovDeg(scale: number, distance?: number): number;

export interface IslandResizeStatus {
  hovered: boolean;
  dragging: boolean;
  scale: number;
  fovDeg: number;
  source: string | null;
}

export interface IslandResizeOptions {
  world?: unknown;
  stage: unknown;
  initialScale?: number;
  distance?: number;
  onScale?: (scale: number) => void;
}

export interface IslandResizeController {
  root: { parent: unknown };
  status: IslandResizeStatus;
  readonly dragging: boolean;
  readonly hovered: boolean;
  setScale(next: number): void;
  startSelect(event?: unknown, space?: unknown): boolean;
  endSelect(event?: unknown): boolean;
  cancel(): void;
  update(
    session: unknown,
    frame: unknown,
    space: unknown,
    viewerPose: unknown,
    handsStatus: HandVisualStatus | null,
    now: number
  ): IslandResizeStatus;
  dispose(): void;
}

export declare function createIslandResize(options: IslandResizeOptions): IslandResizeController;
