export interface EyeBuildingHighlightStatus {
  id: string | null;
  source: "eye-gaze" | "transient-eye" | "viewer-gaze" | null;
  intensity: number;
  buildingCount: number;
}

export interface EyeBuildingHighlightOptions {
  model: unknown;
  getBuildings?: () => Array<{ id?: string; kind?: string; object?: unknown }>;
  getObjectMatrix?: (object: unknown, out: unknown) => unknown;
}

export interface EyeBuildingHighlightController {
  status: EyeBuildingHighlightStatus;
  readonly activeId: string | null;
  update(
    session: unknown,
    frame: unknown,
    space: unknown,
    viewerPose: unknown,
    now: number,
    options?: { enabled?: boolean; ignoreObject?: unknown }
  ): EyeBuildingHighlightStatus;
  beforeRender(): void;
  afterRender(): void;
  dispose(): void;
}

export declare function createEyeBuildingHighlight(
  options: EyeBuildingHighlightOptions
): EyeBuildingHighlightController;
