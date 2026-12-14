import { Box3, BufferAttribute, Matrix4, Vector3 } from "three";

// These authored meshes are merged by district. The lower deck and roads
// share their vertex buffers with the buildings and stay at their source height.
const districtMeshes = new Map([
  ["skyline-supertalls-body",.45],["skyline-supertalls-glow",.45],["skyline-supertalls-beacons",.45],
  ["expanded-projects-body",.52],["expanded-projects-glow",.52],
  ["justice-static-body",.56],["justice-static-glow",.56],
  ["leisure-static-body",.57],["leisure-static-glow",.57]
]);

// Authored estuary building walls, roofs, trim, windows and door colors.
// The pinned geometry's terrain, trees, bridge, harbor boats, and water use separate colors.
const estuaryBuildings = new Set([
  "188,328,305","127,238,220","402,558,485","144,254,242","509,610,521",
  "120,220,209","136,242,223","223,342,301","745,591,468","125,231,212",
  "361,474,418","658,694,546","407,205,162","584,631,491","198,262,220",
  "165,250,227","565,429,323","753,624,434","440,515,434","332,178,136",
  "402,485,402","591,485,332","776,680,479","337,270,184","651,552,381"
]);

function tagEstuaryBuildings(geometry) {
  const color = geometry.getAttribute("color");
  if (!color) return null;
  const mask = new Uint8Array(color.count);
  for (let i=0; i<color.count; i++) {
    const key = [color.getX(i),color.getY(i),color.getZ(i)].map(value=>Math.round(value*1000)).join(",");
    if (estuaryBuildings.has(key)) mask[i]=255;
  }
  const attribute = new BufferAttribute(mask,1,true);
  geometry.setAttribute("palmBuildingMask",attribute);
  return attribute;
}

export function createPalmScenery(cityScene) {
  const layers = [], patches = [];
  const bounds = new Box3();
  const shown = [];
  const inverseCity = new Matrix4(), localMatrix = new Matrix4(), point = new Vector3();
  const collapse = { value: 0 };
  const origin = { value: new Vector3() };
  let ready = false;
  function refresh() {
    if (ready) return;
    ready = true;
    inverseCity.copy(cityScene.matrixWorld).invert();
    const tiles = new Map();
    cityScene.traverse(node => {
      const harbor = /^(harbor-micro-(dispatch|memory|film))$/.test(node.parent?.name);
      const custom = node.parent?.name === "CustomReverseSpaces" && node.userData.customBuildingId;
      const estuary = node.name === "estuary";
      const foundation = districtMeshes.get(node.name) ?? (harbor || custom || estuary ? .45 : undefined);
      if (foundation === undefined || !node.isMesh || node.isInstancedMesh || !node.material?.isMaterial || Array.isArray(node.material)) return;
      const mask = estuary ? tagEstuaryBuildings(node.geometry) : null;
      if (estuary && !mask) return;
      localMatrix.multiplyMatrices(inverseCity,node.matrixWorld);
      const transform = { value:localMatrix.clone() };
      const floor = { value:foundation };
      const material = node.material.clone();
      const sourceMaterial = node.material;
      material.customProgramCacheKey = () => "island-palm-scenery-"+(estuary?"estuary":"district")+"-v2";
      material.onBeforeCompile = (shader,renderer) => {
        sourceMaterial.onBeforeCompile(shader,renderer);
        shader.uniforms.collapseAge = collapse;
        shader.uniforms.collapseOrigin = origin;
        shader.uniforms.districtToIsland = transform;
        shader.uniforms.foundationY = floor;
        shader.vertexShader = shader.vertexShader
          .replace("#include <common>",`#include <common>
            uniform float collapseAge;
            uniform vec3 collapseOrigin;
            uniform mat4 districtToIsland;
            uniform float foundationY;
            ${estuary?"attribute float palmBuildingMask;":""}
            varying float ruinBurn;`)
          .replace("#include <begin_vertex>",`#include <begin_vertex>
            vec3 districtPoint=(districtToIsland*vec4(position,1.0)).xyz;
            float elapsed=collapseAge-min(2.2,length(districtPoint.xz-collapseOrigin.xz)/47.0);
            float damage=smoothstep(0.0,0.68,elapsed)${estuary?"*palmBuildingMask":""};
            float aboveFoundation=max(0.0,districtPoint.y-foundationY);
            transformed.y -= aboveFoundation*damage*0.965;
            transformed.xz += vec2(0.045,-0.035)*aboveFoundation*damage;
            ruinBurn=damage*smoothstep(0.0,0.48,aboveFoundation);`);
        shader.fragmentShader = shader.fragmentShader
          .replace("#include <common>","#include <common>\nvarying float ruinBurn;")
          .replace("#include <color_fragment>","#include <color_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*0.13+vec3(0.022,0.015,0.011),ruinBurn);")
          .replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\ntotalEmissiveRadiance*=1.0-0.98*ruinBurn;");
      };
      layers.push({node,geometry:node.geometry,material,mask,original:null});
      if (!node.name.endsWith("-body")&&!custom&&!estuary) return;
      const positions = node.geometry.getAttribute("position");
      for (let i=0; i<positions.count; i++) {
        if (mask&&!mask.getX(i)) continue;
        point.fromBufferAttribute(positions,i).applyMatrix4(localMatrix);
        if (point.y < foundation+1.2) continue;
        bounds.expandByPoint(point);
        const key = Math.floor(point.x / 12)+":"+Math.floor(point.z / 12);
        if (!tiles.has(key)) tiles.set(key,{x:0,z:0,count:0});
        const tile = tiles.get(key);
        tile.x += point.x;tile.z += point.z;tile.count++;
      }
    });
    for (const tile of tiles.values()) {
      if (tile.count < 3) continue;
      patches.push({base:new Vector3(tile.x/tile.count,.57,tile.z/tile.count),width:6,depth:5,amount:0,scenery:true});
    }
  }
  function update(age,site,ruins) {
    if (!site || age < 0) return 0;
    collapse.value = age;
    origin.value.copy(site);
    for (const layer of layers) {
      if (!layer.node.visible) continue;
      layer.original = layer.node.material;
      layer.node.material = layer.material;
      shown.push(layer);
    }
    let affected = 0;
    for (const patch of patches) {
      const delay = Math.min(2.2,Math.hypot(patch.base.x-site.x,patch.base.z-site.z)/47);
      if (age-delay < .34) continue;
      patch.amount=1;
      ruins.push(patch);
      affected++;
    }
    return affected;
  }
  function restore() {
    for (const layer of shown) layer.node.material=layer.original;
    shown.length=0;
  }
  function dispose() {
    restore();
    for (const {geometry,material,mask} of layers) {
      material.dispose();
      if (mask&&geometry.getAttribute("palmBuildingMask")===mask) geometry.deleteAttribute("palmBuildingMask");
    }
  }
  return {refresh,update,restore,dispose,bounds};
}
