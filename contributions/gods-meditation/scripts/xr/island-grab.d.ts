import type { HandVisualStatus } from "./hand-visuals.js";

export interface IslandGrabStatus {
  touching: boolean;
  touchSide: "left" | "right" | null;
  hoveredId: string | null;
  hoveredKind: string | null;
  grabbing: boolean;
  grabSide: "left" | "right" | null;
  heldId: string | null;
  heldKind: string | null;
  placedCount: number;
  deform: number;
}

export interface IslandGrabOptions {
  stage: unknown;
  model: unknown;
  getScale?: () => number;
  getTargets?: () => Array<{ id?: string; kind?: string; object?: unknown; limbs?: unknown[] }>;
  onSound?: (type: "grab-building" | "grab-person" | "grab-prop" | "release" | "land-building" | "land-person" | "land-prop") => void;
}

export interface IslandGrabController {
  root: { parent: unknown };
  status: IslandGrabStatus;
  readonly grabbing: boolean;
  readonly touching: boolean;
  readonly heldObject: unknown;
  update(
    handsStatus: HandVisualStatus | null,
    now: number,
    options?: { enabled?: boolean; cityScene?: unknown }
  ): IslandGrabStatus;
  beforeRender(cityScene: unknown): void;
  getObjectMatrix<T>(object: unknown, out: T): T;
  getPlacedBuildingTargets(): Array<{ id: string; kind: "building"; object: unknown }>;
  afterRender(): void;
  cancel(): void;
  dispose(): void;
}

export declare function createIslandGrab(options: IslandGrabOptions): IslandGrabController;
