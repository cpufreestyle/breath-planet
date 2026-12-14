# Cat Island 0.6.14 (27)

Run `python scripts/xr/build.py` after installing the locked Node dependencies and before assembling the APK. The build restores the vendored files recorded in `scripts/xr/release-assets-0.6.14.json` from pinned revisions and validates their SHA-256. It then regenerates the WebXR bundles. An existing verified local file is reused for offline builds.

The previously installed device APK had SHA-256 `b8edbc89c688825f7d0b9aa086bd9269f37fadd075a48110161eba020a47c5e7`. The APK is separate from the source review.
