# Meditation soundscapes — source and licence

The three Ogg Vorbis files are offline mixes, not PICO Home assets.

- Field recording: **waves_calm**, original recording by **profispiesser**, [Freesound 543819](https://freesound.org/people/profispiesser/sounds/543819/), CC0 1.0. Todak's recorded-ambience credits explicitly permit redistribution of this recording-derived loop. Its separately restricted synthesized sounds are not included.
- Music: **Ambient Soundscape**, [OpenGameArt source](https://opengameart.org/content/ambient-soundscape), offered under CC0 and CC BY 3.0 according to the pinned upstream asset register; this distribution selects **CC0 1.0**. The mirror identifies the artist as “OpenGameArt contributor”; no more specific identity is claimed here.
- Licence: [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/) / [legal text](https://creativecommons.org/publicdomain/zero/1.0/legalcode).
- Download mirror: [euuuuuuan/todak-public](https://github.com/euuuuuuan/todak-public), pinned revision and exact original URLs/hashes in `SOURCES.json`. `upstream-CREDITS.md` preserves the upstream provenance register. Only the two specifically listed CC0 files are reused; no permission is inferred for the rest of that repository.

Changes: 26-second source windows mixed and equalized, 2-second wrap crossfade producing 24-second loops, stereo resampling to 32 kHz and Vorbis encoding. Shore foregrounds the recording, deep low-passes both layers, stars foregrounds music with a very quiet sea-texture layer. Deep and stars are artistic soundscapes, not claimed underwater or space field recordings. No new copyright restriction is asserted on these edits; they may be reused under CC0.

Reproduction: run `python rebuild.py` in a system with FFmpeg on PATH. It downloads the pinned originals into a temporary directory, verifies full output decoding, and records hashes and exact filters. Vorbis binary hashes may differ across FFmpeg/libvorbis versions. Internet is needed only for rebuilding; application playback is entirely offline.

Verification boundary: GitHub's pinned per-asset licence register and credits were read. The original Freesound/OpenGameArt pages were not accessible through the web reader during this run; the upstream licence attribution is retained transparently rather than claiming a fresh upstream-page review.
