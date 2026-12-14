/** Prefer one city simulation step per XR frame. Fall back to every second
 * frame after sustained deadline misses and retry full rate after recovery. */
export function createCityCadence() {
  let lastFrame: number | null = null;
  let slowdown = 0;
  let healthyMs = 0;
  let reduced = false;
  let skip = false;
  return function shouldStep(time: number, refreshRate: number | undefined, previousCpuMs: number) {
    const budget = 1000 / (refreshRate || 90);
    const interval = lastFrame === null ? budget : time - lastFrame;
    lastFrame = time;
    if (interval > budget * 5 || interval <= 0) {
      slowdown = 0;
      healthyMs = 0;
      skip = false;
      return true;
    }
    const late = interval > budget * 1.45 || previousCpuMs > budget * 0.88;
    slowdown = late ? Math.min(8, slowdown + 2) : Math.max(0, slowdown - 1);
    healthyMs = late ? 0 : healthyMs + interval;
    if (slowdown >= 6) reduced = true;
    if (healthyMs > 1200) reduced = false;
    skip = reduced && !skip;
    return !skip;
  };
}

