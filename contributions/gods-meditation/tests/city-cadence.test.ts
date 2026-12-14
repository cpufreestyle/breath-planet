import test from "node:test";
import assert from "node:assert/strict";
import { createCityCadence } from "../scripts/xr/city-cadence.ts";

test("city runs at headset cadence with headroom and returns to full speed after sustained load", () => {
  const step = createCityCadence();
  let elapsed = 0;
  function ticks(count: number, cpu: number) {
    let updates = 0;
    for (let i = 0; i < count; i++) {
      elapsed += 1000 / 90;
      if (step(elapsed, 90, cpu)) updates++;
    }
    return updates;
  }
  assert.equal(ticks(90, 4), 90);
  ticks(10, 11);
  assert.equal(ticks(90, 11), 45);
  ticks(150, 4);
  assert.equal(ticks(90, 4), 90);
});
