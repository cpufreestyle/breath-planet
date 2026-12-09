import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const threeModule = "three";
const { BufferAttribute, BufferGeometry, Mesh, Scene } = await import(threeModule);
const { tagEstuaryGrabRanges } = await import(new URL("../scripts/xr/estuary-grab-ranges.js", import.meta.url).href);
const { createIslandGrabParts } = await import(new URL("../scripts/xr/island-grab-parts.js", import.meta.url).href);

function unpackStreetModel() {
  const folder = new URL("../android/vr/src/main/assets/cat-city/", import.meta.url);
  const file = readdirSync(folder).find(name => name.endsWith(".bin"));
  assert.ok(file);
  const bytes = readFileSync(new URL(file, folder));
  assert.equal(bytes.toString("ascii", 0, 4), "CIS1");
  const chunks = bytes.readUInt32LE(4);
  const body = bytes.subarray(8 + chunks*12);
  const glb = Buffer.from(body);
  for (let chunk = 0; chunk < chunks; chunk++) {
    const base = 8 + chunk*12;
    const offset = bytes.readUInt32LE(base);
    const length = bytes.readUInt32LE(base+4);
    const stride = bytes.readUInt32LE(base+8);
    let read = offset;
    for (let byte = 0; byte < stride; byte++) {
      let value = 0;
      for (let out = offset+byte; out < offset+length; out += stride) {
        value = (value+body[read++]) & 255;
        glb[out] = value;
      }
    }
  }
  const jsonLength = glb.readUInt32LE(12);
  const json = JSON.parse(glb.toString("utf8",20,20+jsonLength));
  const mesh = json.meshes.find((entry:{name:string})=>entry.name==="estuary");
  const primitive = mesh.primitives[0];
  const bin = glb.subarray(28+jsonLength);
  function accessorOffset(index:number) {
    const accessor = json.accessors[index];
    const view = json.bufferViews[accessor.bufferView];
    return { accessor, offset:(accessor.byteOffset??0)+(view.byteOffset??0) };
  }
  const positions = accessorOffset(primitive.attributes.POSITION);
  const index = accessorOffset(primitive.indices);
  assert.equal(positions.accessor.componentType,5126);
  assert.equal(index.accessor.componentType,5123);
  const xyz = new Float32Array(positions.accessor.count*3);
  const indices = new Uint16Array(index.accessor.count);
  for (let i=0;i<xyz.length;i++) xyz[i]=bin.readFloatLE(positions.offset+i*4);
  for (let i=0;i<indices.length;i++) indices[i]=bin.readUInt16LE(index.offset+i*2);
  return {xyz,indices};
}

test("the released riverfront has 33 separate building ranges and leaves hills and water untagged",()=>{
  const {xyz,indices}=unpackStreetModel();
  const geometry=new BufferGeometry();
  geometry.setAttribute("position",new BufferAttribute(xyz,3));
  geometry.setIndex(new BufferAttribute(indices,1));
  const scene=new Scene(), mesh=new Mesh(geometry);
  mesh.name="estuary";
  scene.add(mesh);
  tagEstuaryGrabRanges(scene);
  const ranges=geometry.userData.islandGrabRanges;
  assert.ok(ranges);
  assert.equal(ranges.length,33);
  assert.equal(ranges.reduce((sum:number,range:{count:number})=>sum+range.count,0),6352*3);
  let prior=0;
  for(const {id,start,count} of ranges){
    assert.match(id,/^estuary-(shore|hillside)-\d+$/);
    assert.ok(start>=prior&&start%3===0&&count%3===0);
    prior=start+count;
    let minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity;
    for(let i=start;i<prior;i++){
      const at=indices[i]*3;
      minX=Math.min(minX,xyz[at]);maxX=Math.max(maxX,xyz[at]);
      minZ=Math.min(minZ,xyz[at+2]);maxZ=Math.max(maxZ,xyz[at+2]);
      assert.ok(xyz[at+1]>=0&&xyz[at+1]<8);
    }
    assert.ok(maxX-minX>3&&maxX-minX<7);
    assert.ok(maxZ-minZ>3&&maxZ-minZ<6);
    assert.ok(minX>=-51&&maxX<=52&&minZ>=-46&&maxZ<0);
  }
  const grabParts=createIslandGrabParts(scene);
  assert.equal(grabParts.targets.length,33);
  const example=grabParts.targets.find((target:{id:string})=>target.id==="estuary-hillside-11");
  const range=ranges.find((entry:{id:string})=>entry.id===example.id);
  assert.equal(example.object.children.length,0);
  example.prepare();
  const extracted=example.object.children[0].geometry.getAttribute("position");
  assert.equal(extracted.count,range.count);
  assert.equal(mesh.geometry.drawRange.count,indices.length-range.count);
  const remainder=mesh.geometry.index.array;
  for(let i=0;i<mesh.geometry.drawRange.count;i++){
    assert.equal(remainder[i],indices[i<range.start?i:i+range.count]);
  }
  for(let i=0;i<range.count;i++){
    const from=indices[range.start+i]*3;
    assert.deepEqual([extracted.getX(i),extracted.getY(i),extracted.getZ(i)],Array.from(xyz.slice(from,from+3)));
  }
  grabParts.dispose();
  assert.equal(mesh.geometry,geometry);
  delete geometry.userData.islandGrabRanges;
  [indices[0],indices[1]]=[indices[1],indices[0]];
  tagEstuaryGrabRanges(scene);
  assert.equal(geometry.userData.islandGrabRanges,undefined);
  geometry.dispose();mesh.material.dispose();
});
