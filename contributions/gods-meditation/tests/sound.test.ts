import test from "node:test";
import assert from "node:assert/strict";
import {palette,render,type Theme} from "../src/sound.ts";
test("three distinct 24 second loops with headroom and continuous boundaries",()=>{
  const fingerprints = new Set<string>();
  for(const id of Object.keys(palette) as Theme[]){
    const wave=render(id);
    assert.equal(wave.readUInt32LE(40),24*24000*2);
    let peak=0;
    for(let i=44;i<wave.length;i+=2) peak=Math.max(peak,Math.abs(wave.readInt16LE(i)));
    assert.ok(peak>3000 && peak<26000);
    assert.ok(Math.abs(wave.readInt16LE(44)-wave.readInt16LE(wave.length-2))<1200);
    fingerprints.add(wave.subarray(100,160).toString("hex"));
  }
  assert.equal(fingerprints.size,3);
});
