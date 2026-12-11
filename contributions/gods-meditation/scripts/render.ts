import { writeFileSync, mkdirSync } from "node:fs";
import { palette, render, type Theme } from "../src/sound.ts";
import {execFileSync} from "node:child_process";
const masters = "audio/masters";
mkdirSync(masters,{recursive:true});
const raw = "android/vr/src/main/res/raw";
mkdirSync(raw,{recursive:true});
for (const theme of Object.keys(palette) as Theme[]) {
  const source=masters+"/"+theme+".wav";
  writeFileSync(source,render(theme));
  execFileSync("ffmpeg",["-nostdin","-loglevel","error","-y","-i",source,"-c:a","flac","-compression_level","8",raw+"/"+theme+".flac"]);
}
