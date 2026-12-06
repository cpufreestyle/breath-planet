import {BufferAttribute, BufferGeometry, Color, DynamicDrawUsage, Points, ShaderMaterial} from "three";

const sparksPerBurst = 24;
const burstSlots = 3;
const capacity = sparksPerBurst * burstSlots;
const lifetime = .92;
const selectedKinds = new Set(["peony", "ring", "star"]);

export function parkFireworks(scene) {
 const geometry = new BufferGeometry();
 function attribute(name, width) {
   const data = new BufferAttribute(new Float32Array(capacity * width), width).setUsage(DynamicDrawUsage);
   geometry.setAttribute(name, data);
   return data;
 }
 const position = attribute("position", 3);
 const tint = attribute("tint", 3);
 const shape = attribute("shape", 2);
 const material = new ShaderMaterial({
   transparent: true,
   depthWrite: false,
   toneMapped: false,
   vertexShader: `
     attribute vec3 tint;
     attribute vec2 shape;
     varying vec3 sparkColor;
     varying float strength;
     void main() {
       vec4 view = modelViewMatrix * vec4(position, 1.);
       float sceneScale = length(modelViewMatrix[0].xyz);
       gl_Position = projectionMatrix * view;
       gl_PointSize = clamp(shape.x * sceneScale * 650. / max(.12, -view.z), 1., 8.);
       sparkColor = tint;
       strength = shape.y;
     }`,
   fragmentShader: `
     varying vec3 sparkColor;
     varying float strength;
     void main() {
       vec2 p = abs(gl_PointCoord - .5);
       float diamond = p.x + p.y * .85;
       float edge = 1. - smoothstep(.39, .5, diamond);
       float body = 1. - smoothstep(.30, .44, diamond);
       float core = 1. - smoothstep(.02, .14, diamond);
       gl_FragColor = vec4(mix(sparkColor * mix(.31, 1., body), vec3(1.), core * .23),
                           strength * edge);
       #include <colorspace_fragment>
     }`,
 });
 const points = new Points(geometry, material);
 points.name = "park-firework-colored-sparks";
 points.renderOrder = 8;
 points.frustumCulled = false;
 points.visible = false;
 scene.add(points);
 const bursts = [];
 let rotation = 0;
 const primary = new Color(), accent = new Color();
 function draw(count) {
   geometry.setDrawRange(0, count);
   points.visible = count > 0;
 }
 function clear() {
   bursts.length = 0;
   rotation = 0;
   draw(0);
 }
 clear();
 return {
   burst({x, y, z, kind, power, hex, accent: accentHex}) {
     if (!selectedKinds.has(kind) || bursts.length >= burstSlots) return;
     rotation += 1.73;
     bursts.push({x, y, z, power, hex, accentHex, age: 0, rotation});
   },
   step(seconds) {
     if (!bursts.length || seconds <= 0) return;
     let count = 0;
     for (let index = bursts.length - 1; index >= 0; index--) {
       const cue = bursts[index];
       cue.age += seconds;
       if (cue.age >= lifetime) {
         bursts.splice(index, 1);
         continue;
       }
       primary.setHex(cue.hex);
       accent.setHex(cue.accentHex || cue.hex);
       for (let spark = 0; spark < sparksPerBurst; spark++) {
         const late = spark >= 15;
         const age = cue.age - (late ? .21 : .09);
         if (age <= 0) continue;
         const angle = spark * 2.399963 + cue.rotation;
         const radius = (2.8 + ((spark * 7) % 13) * .24 + age * (late ? 10 : 16)) * cue.power;
         const depth = (spark % 5 - 2) * (1.1 + age);
         position.setXYZ(count, cue.x + Math.cos(angle) * radius,
           cue.y + Math.sin(angle) * radius * .72 - age * age * 3.2, cue.z + depth);
         const color = late || spark % 4 === 0 ? accent : primary;
         tint.setXYZ(count, color.r, color.g, color.b);
         const opacity = .92 * Math.min(1, age * 25, (lifetime - cue.age) * 6);
         shape.setXY(count, late ? .82 : 1.04, opacity);
         count++;
       }
     }
     draw(count);
     if (!count) return;
     for (const data of [position, tint, shape]) {
       data.clearUpdateRanges();
       data.addUpdateRange(0, count * data.itemSize);
       data.needsUpdate = true;
     }
   },
   clear,
   dispose() {
     clear();
     points.removeFromParent();
     geometry.dispose();
     material.dispose();
   },
 };
}
