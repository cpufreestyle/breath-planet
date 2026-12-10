export declare const WHEEL_CENTER_LOCAL: { x: number; y: number; z: number };
export declare const HANDBRAKE_LOCAL: { x: number; y: number; z: number };

export interface HandSampleLocal {
  pos: { x: number; y: number; z: number };
  gripping: boolean;
  roll?: number;
  yaw?: number;
}

export interface HandWheelState {
  active: boolean;
  gestureType: "none" | "two-hand-wheel" | "one-hand-wheel" | "one-hand-twist";
  handsOnWheel: number;
  leftGripping: boolean;
  rightGripping: boolean;
  leftLocal: { x: number; y: number; z: number } | null;
  rightLocal: { x: number; y: number; z: number } | null;
  pushZ: number;
  steer: number;
  throttle: number;
  brake: number;
  handbrake: boolean;
  boost: boolean;
}

export interface HandSteeringWheel {
  stepLocal(
    samples: { left?: HandSampleLocal; right?: HandSampleLocal },
    now: number,
    controlMode?: "cockpit" | "topdown"
  ): HandWheelState;
  sampleXr(
    session: unknown,
    frame: unknown,
    space: unknown,
    rig: unknown,
    now: number,
    controlMode?: "cockpit" | "topdown"
  ): HandWheelState;
  reset(): void;
}

export declare function createHandSteeringWheel(options?: {
  wheelX?: number;
  wheelY?: number;
  wheelZ?: number;
  hbX?: number;
  hbY?: number;
  hbZ?: number;
}): HandSteeringWheel;
