export interface Vec3Like {
  x: number;
  y: number;
  z: number;
}

export declare const HAND_JOINTS: readonly string[];
export declare const HAND_BONES: readonly (readonly [number, number])[];

export interface HandVisualStatus {
  left: boolean;
  right: boolean;
  leftPinch: boolean;
  rightPinch: boolean;
  leftPinchPos: Vec3Like;
  rightPinchPos: Vec3Like;
  leftRotation?: { x: number; y: number; z: number; w: number } | null;
  rightRotation?: { x: number; y: number; z: number; w: number } | null;
  leftRayActive?: boolean;
  leftRayOrigin?: Vec3Like;
  leftRayDir?: Vec3Like;
  rightRayActive?: boolean;
  rightRayOrigin?: Vec3Like;
  rightRayDir?: Vec3Like;
  leftInput: unknown;
  rightInput: unknown;
  joints: number;
  mode?: "xr-hand" | "grip-hand" | "none";
  sourceCount?: number;
}

export interface HandVisualUpdateOptions {
  showRays?: boolean;
  onHandPinch?: ((inputSource: unknown, side: "left" | "right") => void) | null;
}

export interface HandVisuals {
  root: { parent: unknown; visible: boolean };
  status: HandVisualStatus;
  setPointerPinch(inputSource: unknown, pressed: boolean): void;
  update(
    session: unknown,
    frame: unknown,
    space: unknown,
    now: number,
    options?: HandVisualUpdateOptions
  ): HandVisualStatus;
  dispose(): void;
}

export declare function createHandVisuals(world: unknown): HandVisuals;
