import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import {Worker as NodeWorker} from "node:worker_threads";

const {roomDecoder} = await import(new URL("../scripts/creation/room-decoder.js", import.meta.url).href);
const modulePath: string = "three/examples/jsm/libs/meshopt_decoder.module.js";
const {MeshoptDecoder} = await import(modulePath);
const base = new URL("../android/vr/src/main/assets/xr/creation/", import.meta.url);
const glb = readFileSync(new URL("nature/seated-room.glb", base));
const jsonSize = glb.readUInt32LE(12);
const gltf = JSON.parse(glb.toString("utf8", 20, 20 + jsonSize));
const bin = glb.subarray(28 + jsonSize);

test("room worker produces the original bytes for every compressed bedroom buffer", async t => {
  const code = readFileSync(new URL("room-decoder.js", base), "utf8");
  let closed = false;
  class BrowserWorker {
    thread: NodeWorker;
    onmessage?: (event: {data: unknown}) => void;
    constructor(url: string) {
      assert.equal(url, "room-decoder.js");
      this.thread = new NodeWorker(`
        const {parentPort}=require("node:worker_threads");
        globalThis.self={postMessage:(...args)=>parentPort.postMessage(...args)};
        ${code}
        parentPort.on("message",data=>self.onmessage({data}));
      `, {eval: true});
      this.thread.on("message", data => this.onmessage?.({data}));
    }
    postMessage(data: unknown, transfer: ArrayBuffer[]) {this.thread.postMessage(data, transfer);}
    terminate() {closed = true; void this.thread.terminate();}
  }
  const previous = Object.getOwnPropertyDescriptor(globalThis, "Worker");
  Object.defineProperty(globalThis, "Worker", {value: BrowserWorker, configurable: true});
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, "Worker", previous);
    else Reflect.deleteProperty(globalThis, "Worker");
  });
  const controller = new AbortController();
  const {decoder, close} = roomDecoder(controller.signal);
  t.after(close);
  let count = 0;
  for (const view of gltf.bufferViews) {
    const ext = view.extensions?.EXT_meshopt_compression;
    if (!ext) continue;
    const start = ext.byteOffset ?? 0;
    const source = new Uint8Array(bin.buffer, bin.byteOffset + start, ext.byteLength);
    const args = [ext.count, ext.byteStride, source, ext.mode, ext.filter];
    assert.deepEqual(await decoder.decodeGltfBufferAsync(...args), await MeshoptDecoder.decodeGltfBufferAsync(...args));
    count++;
  }
  assert.ok(count > 0);
  controller.abort();
  assert.equal(closed, true);
  assert.throws(() => decoder.decodeGltfBufferAsync(), {name: "AbortError"});
});

test("an unavailable worker script retries pending decodes from intact source bytes", async t => {
  const old = Object.getOwnPropertyDescriptor(globalThis, "Worker");
  class MissingScript {
    onerror?: (event: Event) => void;
    postMessage() {queueMicrotask(() => this.onerror?.(new Event("error")));}
    terminate() {}
  }
  Object.defineProperty(globalThis, "Worker", {value: MissingScript, configurable: true});
  t.after(() => {
    if (old) Object.defineProperty(globalThis, "Worker", old);
    else Reflect.deleteProperty(globalThis, "Worker");
  });
  const {decoder, close} = roomDecoder(new AbortController().signal);
  t.after(close);
  const ext = gltf.bufferViews.find((v: {extensions?: {EXT_meshopt_compression?: unknown}}) =>
    v.extensions?.EXT_meshopt_compression).extensions.EXT_meshopt_compression;
  const source = Uint8Array.from(bin.subarray(ext.byteOffset ?? 0, (ext.byteOffset ?? 0) + ext.byteLength));
  const args = [ext.count, ext.byteStride, source, ext.mode, ext.filter];
  const [first, second, expected] = await Promise.all([
    decoder.decodeGltfBufferAsync(...args), decoder.decodeGltfBufferAsync(...args), MeshoptDecoder.decodeGltfBufferAsync(...args)
  ]);
  assert.deepEqual(first, expected);
  assert.deepEqual(second, expected);
});
