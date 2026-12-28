# Video provenance

All videos on the project landing page are rendered from stored e8-simulator data. No AI-generated imagery is used.

## A-8 wavepacket scattering

- **Source**: the canonical A-8 monopole-scattering run, re-exported at every propagation step (40 steps; 41 samples, f00–f40).
- **Verification**: samples f00, f10, f20, f30, and f40 are byte-identical to the stored canonical frames m1_scatter_f00–f04.
- **Type**: true time evolution (not an orbit or a loop of unrelated frames).
- **Rendering**: dark-theme showcase engine; 2400 × 1800 frames, scaled to 1600 × 1200, H.264, 20 fps; centroid trail and free straight reference reconstructed from the VTU points.

## 360° turntables

- **c3 orbital** — stored snapshot `results/vtu/c3.vtu`.
- **SU(2) hedgehog** — stored snapshot `results/vtu/m2_hedgehog.vtu`.
- **Spin-2 wavepacket** — stored snapshot `results/vtu/qg2b_gw_wavepacket.vtu`.
- **Electroweak bubble** — stored snapshot `results/vtu/w8_fopt_bubble_d6.vtu`.
- Each clip rotates the camera through 360° over 60 frames (24 fps) around the stored snapshot. These are **not** time-evolution clips.
- Renderer: the accepted showcase engine in `Jecision-Digital/e8-simulator/scripts/showcase`; dark theme; frames downscaled from 2400 × 1800 to 1600 × 1200; H.264.

## Playback

The landing page plays the clips muted with standard browser controls; the A-8 and turntable assets live in `assets/videos/`.
