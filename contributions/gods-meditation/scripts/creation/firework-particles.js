import * as T from "three";

const centres = [[-4,9,-18], [7,12,-23], [-13,11,-21], [12,11,15]];
const colours = [0xffbd5f, 0x6ce4d8, 0xe99fde, 0xa6d28b].map(colour => new T.Color(colour));
// The teal burst overlaps the next gold burst as a fading lower-energy layer.
const overlap = [0, 1.48, 0, 0];
export const fireworkTiming = Object.freeze({period:19, phaseStep:4.3, secondWave:.24, hold:.78});

const vertexShader = `
attribute vec3 origin, direction, tint;
attribute vec4 motion;
attribute vec3 shape;
uniform float t, period, hold;
varying vec2 mark;
varying vec3 shade;
varying float opacity, kind, trailStrength;

vec3 flight(float age) {
  return origin + direction * motion.z * (1. - exp(-age * .66))
    - vec3(0., .105 * age * age, 0.);
}
void main() {
  kind = shape.x;
  shade = tint;
  mark = position.xy;
  trailStrength = 1.;
  float age = mod(t + motion.x, period) - motion.y;
  float progress = age / motion.w;
  opacity = smoothstep(0., .035, age) * (1. - smoothstep(hold, 1., progress));
  if (opacity <= 0.) {
    gl_Position = vec4(2., 2., 2., 1.);
    return;
  }
  vec4 head = modelViewMatrix * vec4(flight(age), 1.);
  if (kind == 2.) {
    // Three connected spans sample the same falling arc as their carrier.
    float headAge = max(0., age - shape.z * .32);
    head = modelViewMatrix * vec4(flight(headAge), 1.);
    vec4 tail = modelViewMatrix * vec4(flight(max(0., headAge - .32)), 1.);
    vec2 delta = head.xy - tail.xy;
    vec2 crosswise = vec2(delta.y, -delta.x) / max(.0001, length(delta));
    float along = mark.y * .5 + .5;
    trailStrength = (1. - (shape.z + 1. - along) / 3.) * smoothstep(0., .12, headAge);
    head = mix(tail, head, along);
    head.xy += crosswise * mark.x * shape.y * mix(.13, 1., trailStrength);
  } else {
    float angle = direction.x * 5. + direction.y * age * .65;
    if (kind == 4.) {
      head.xy += mark * shape.y * mix(.40, 1., progress);
    } else {
      vec2 q = mark * vec2(1., kind == 3. ? 1. : 1.24);
      head.xy += mat2(cos(angle), sin(angle), -sin(angle), cos(angle)) * q * shape.y;
    }
  }
  gl_Position = projectionMatrix * head;
}
`;

const fragmentShader = `
varying vec2 mark;
varying vec3 shade;
varying float opacity, kind, trailStrength;
void main() {
  float alpha;
  vec3 colour;
  #ifdef FIREWORK_ACCENT
    float circle = length(mark);
    alpha = opacity * (1. - smoothstep(.12, 1., circle));
    colour = mix(shade, vec3(1., .94, .82), kind == 4. ? .31 : .16);
    alpha *= kind == 4. ? .55 : .52;
  #else
    float diamond = abs(mark.x) + abs(mark.y);
    float star = diamond + min(abs(mark.x), abs(mark.y)) * 2.1;
    float contour = kind == 2. ? abs(mark.x) : (kind == 1. ? star : diamond);
    float edge = max(fwidth(contour), .025);
    float inside = 1. - smoothstep(.72 - edge, .72 + edge, contour);
    float core = 1. - smoothstep(.16, .35, contour);
    vec3 body = min(shade * 1.28, vec3(1.));
    colour = mix(shade * .25, body, inside);
    colour = mix(colour, mix(body, vec3(1.), .32), core * .72);
    alpha = opacity * (1. - smoothstep(1. - edge, 1. + edge, contour));
    alpha *= kind == 2. ? .90 * trailStrength : .96;
  #endif
  gl_FragColor = vec4(colour, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  // Transform colour first so the blended output remains correctly premultiplied.
  #include <premultiplied_alpha_fragment>
}
`;

function batch(particles, additive, clock, geo, mat) {
  const geometry = geo(new T.InstancedBufferGeometry());
  geometry.setAttribute("position", new T.Float32BufferAttribute([-1,-1,0, 1,-1,0, 1,1,0, -1,1,0], 3));
  geometry.setIndex([0,1,2, 0,2,3]);
  for (const [key, size] of [["origin",3], ["direction",3], ["tint",3], ["motion",4], ["shape",3]]) {
    geometry.setAttribute(key, new T.InstancedBufferAttribute(new Float32Array(particles.flatMap(p => p[key])), size));
  }
  geometry.instanceCount = particles.length;
  const material = mat(new T.ShaderMaterial({
    transparent:true, depthWrite:false, premultipliedAlpha:!additive,
    blending:additive ? T.AdditiveBlending : T.NormalBlending,
    defines:additive ? {FIREWORK_ACCENT:1} : {},
    uniforms:{t:clock, period:{value:fireworkTiming.period}, hold:{value:fireworkTiming.hold}},
    vertexShader, fragmentShader
  }));
  const mesh = new T.Mesh(geometry, material);
  mesh.name = additive ? "firework-accents" : "firework-colour-and-trails";
  mesh.renderOrder = additive ? 7 : 6;
  mesh.frustumCulled = false;
  return mesh;
}

export function makeFireworkParticles(geo, mat) {
  const bodies = [], accents = [], clock = {value:0};
  let seed = 7007;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  for (let burst = 0; burst < centres.length; burst++) {
    const origin = centres[burst];
    const tint = colours[burst].toArray();
    const phase = burst * fireworkTiming.phaseStep;
    accents.push({origin, tint, direction:[0,0,0], motion:[phase,0,0,.13], shape:[4,.20,0]});
    for (let i = 0; i < 112; i++) {
      const azimuth = i * 2.399963 + random() * .54;
      const height = 1 - 2 * (i + .5) / 112;
      const radius = Math.sqrt(1 - height * height);
      const direction = [Math.cos(azimuth) * radius, height, Math.sin(azimuth) * radius];
      const delay = i % 3 === 0 ? fireworkTiming.secondWave : 0;
      const reach = (delay ? 2.4 : 3.1) + random() * 2.1;
      const willow = i % 7 === 0;
      const duration = 4.0 + random() * 1.08 + (willow ? .96 : 0) + overlap[burst];
      const gleam = i % 5 === 0;
      const size = (gleam ? .145 : .101) + random() * .050;
      if (willow) {
        for (let span = 2; span >= 0; span--) {
          bodies.push({origin, tint, direction, motion:[phase,delay,reach,duration], shape:[2,.109,span]});
        }
      }
      bodies.push({origin, tint, direction, motion:[phase,delay,reach,duration], shape:[gleam ? 1 : 0,size,0]});
      if (i % 5 === 0) {
        const delayEmber = delay + .38 + (i % 9) * .06;
        const emberLife = 4.65 + (i % 11) * .104;
        accents.push({origin, tint, direction, motion:[phase,delayEmber,reach * .81,emberLife], shape:[3,.085,0]});
      }
    }
  }
  const layers = [batch(bodies, false, clock, geo, mat), batch(accents, true, clock, geo, mat)];
  return {layers, update(t) { clock.value = t; }};
}
