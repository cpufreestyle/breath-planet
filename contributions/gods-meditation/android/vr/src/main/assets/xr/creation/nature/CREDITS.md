# Third-party environment artwork

- Emperor angelfish update v2 by Mikhail Nesterov. [Original model](https://sketchfab.com/3d-models/emperor-angelfish-update-v2-3dc2d360d98c485496899121792ebcce), licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). [Optimised GLB distributed by web-ocean-3d](https://github.com/2600th/web-ocean-3d/blob/142320e178f7211922e2ef08cc2b606a7d86ec21/public/models/dressing/emperor_angelfish.glb). The packaged file retains that mesh and texture. The application rescales, places and animates a school of copies.
- Coast Land Rocks 03 by Rob Tuytel and Rico Cilliers. [Poly Haven original](https://polyhaven.com/a/coast_land_rocks_03), [CC0](https://creativecommons.org/publicdomain/zero/1.0/). The low-detail mesh comes from [web-ocean-3d](https://github.com/2600th/web-ocean-3d/tree/9a165f2f980700b00ad2863accb033c28c398ed4). Instances are tinted and placed around the beach.
- Palm tree geometry from [Tideline](https://github.com/ProfRino/tideline/blob/7999581dcd61e158e8277d9b54592b45c790e2b3/src/flora.js), MIT, see Tideline-LICENSE.txt. Fixed seed, geometry batched by material.
- Star distribution adapted from Diego F. Goberna’s [A-Frame Environment Component](https://github.com/supermedium/aframe-environment-component/blob/e690eff7fac2e6c6a9286b8cb1591331692655d5/index.js), MIT, see Starfield-LICENSE.txt. The adaptation uses a repeatable seed, vertex colours and one Three.js point cloud.

The skies, sea, light shafts, shoreline and room transition are composed in the application. Sound credits are in the adjacent sound/LICENSE.md file.

## 0.5.1 sky and water

Kloofendal 48d Partly Cloudy (Pure Sky) by Greg Zaal, sky edits by Jarod Guest. [Original CC0 HDRI](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky), [CC0 license](https://polyhaven.com/license). The local JPG is a cropped, rotated, vertically remapped and tone-mapped derivative. The source digest and deterministic water texture bake are in scripts/creation/bake_environment_textures.py. The two slopes and the caustic mask share one locally generated tile.

Technical references for the original mobile shaders and staging: [Three.js ocean](https://github.com/mrdoob/three.js/blob/dev/examples/webgl_shaders_ocean.html), [WebGL Water](https://github.com/evanw/webgl-water), [A-Frame environment presets](https://github.com/supermedium/aframe-environment-component). No code or scene pack from these examples was added in this revision.
