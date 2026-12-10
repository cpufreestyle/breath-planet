export declare const WORLD_SCALE: number;
export declare const ROAD_SURFACE_Y: number;
export declare const ROAD_HALF_WIDTH: number;

export interface BuildingBounds {
  id: string;
  name: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface LandmarkInfo {
  id: string;
  name: string;
  dist: number;
}

export interface PaceNote {
  severity: "fast" | "medium" | "sharp" | "danger";
  dir: "straight" | "left" | "right";
  label: string;
  mod: string;
  dist: number;
}

export interface TrackSample {
  s: number;
  pos: [number, number, number];
  yaw: number;
  curv: number;
  fwd: [number, number, number];
  right: [number, number, number];
}

export interface RallyInput {
  steer?: number;
  throttle?: number;
  brake?: number;
  handbrake?: boolean;
  boost?: boolean;
}

export interface RallyTelemetry {
  kmh: number;
  gear: string;
  rpmNorm: number;
  boost: number;
  boosting: boolean;
  driftScore: number;
  driftCombo: number;
  driftBank: number;
  drifting: boolean;
  laps: number;
  mode: "rally" | "freeroam";
  weather: "rain" | "clear";
  autoDemo: boolean;
  paceNote: PaceNote;
  landmark: LandmarkInfo;
}

export declare class RallyTrack {
  scale: number;
  roadHalfWidth: number;
  surfaceY: number;
  points: [number, number][];
  cumS: number[];
  totalLength: number;
  buildings: BuildingBounds[];
  landmarks: { id: string; name: string; x: number; z: number }[];
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  constructor(scale?: number);
  wrapS(s: number): number;
  sampleAtS(s: number): TrackSample;
  projectToTrack(x: number, z: number): { s: number; lat: number; dist: number; sample: TrackSample };
  getUpcomingPaceNote(s: number, lookAheadMeters?: number): PaceNote;
  nearestLandmark(x: number, z: number): LandmarkInfo;
  resolveFreeRoamCollision(
    x: number,
    z: number,
    vx: number,
    vz: number,
    radius?: number
  ): { x: number; z: number; vx: number; vz: number; hit: boolean };
}

export declare class RallyPhysics {
  track: RallyTrack;
  mode: "rally" | "freeroam";
  weather: "rain" | "clear";
  s: number;
  lat: number;
  speed: number;
  yawRate: number;
  driftAngle: number;
  steerInput: number;
  wheelSpin: number;
  bodyRoll: number;
  bodyPitch: number;
  suspBounce: number;
  boosting: boolean;
  boost: number;
  isBraking: boolean;
  brakeGlow: number;
  backfireEvent: boolean;
  autoDemo: boolean;
  driftScore: number;
  driftCombo: number;
  driftBank: number;
  laps: number;
  totalDistance: number;
  simTime: number;
  pos: [number, number, number];
  yaw: number;
  headingYaw: number;
  fwd: [number, number, number];
  right: [number, number, number];
  paceNote: PaceNote;
  landmark: LandmarkInfo;
  constructor(track: RallyTrack);
  reset(): void;
  setMode(nextMode: "rally" | "freeroam"): void;
  setWeather(weather: "rain" | "clear"): void;
  getTelemetry(): RallyTelemetry;
  step(dt: number, input?: RallyInput): void;
}
