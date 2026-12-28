# e8-simulator — monographs & visual showcase

This is the companion repository to [Jecision-Digital/e8-simulator](https://github.com/Jecision-Digital/e8-simulator). The simulator code, tests, Lean formalization, and stored numerical results live in the main repository. This companion repository holds the reader-facing monographs and the visual gallery.

## Monographs

The final sim-v0.9.3 editions are available in PDF form:

- [English monograph — From E8 to the Three Rulers (57 pages)](monographs/e8_monograph_en.pdf)
- [中文專著 — 從 E8 到三把尺（56 頁）](monographs/e8_monograph_zh.pdf)
- [SHA256SUMS](monographs/SHA256SUMS)

The Page 2 colophon records the main repository commit 34e762967b86c5e5de8f6da20cc27d6a1be09ce1 and verified tree 1dd585cdb17a19dbace3c33e5d74dc2c6647a09a. The monographs are archived at Zenodo as [Book DOI 10.5281/zenodo.25707690](https://doi.org/10.5281/zenodo.25707690). The software has a separate [Zenodo Software DOI](https://doi.org/10.5281/zenodo.25708334).

## Visual showcase

The root page [index.html](index.html) is the project landing page: it introduces the verification record, selected demos, the full visual gallery, the monographs, and the quickstart. The gallery contains 17 dark-theme plates, 2 hero banners, and the A-8 monopole scattering animation. The landing page is live at <https://jecision-digital.github.io/e8-monograph-showcase/>.

The images are selected renders of reproducible e8-simulator outputs; the main repository remains the source of record for the underlying calculations and stored results. The landing page's Evidence section is a worked tutorial from the stored c3.vtu field through RBF reconstruction to the final 2400 × 1800 render.

## Video demos

- **A-8 time evolution** — 41 per-step samples from the 40-step A-8 run, re-rendered for video.
- **360° turntables** — camera orbits around the stored c3 orbital, m2 hedgehog, qg2b spin-2, and w8 electroweak-bubble snapshots. These are not time evolution.
- All clips are rendered from stored simulation data; see [VIDEO_PROVENANCE.md](VIDEO_PROVENANCE.md).

## Licenses and legal notices

- Monographs, PDFs, images, visual assets, showcase page markup/styles, and documentation in this repository are licensed under **CC BY-NC-SA 4.0**. See [LICENSE-DOCS](LICENSE-DOCS).
- Names, logos, and trademarks are not licensed and must not imply endorsement. See [NOTICE](NOTICE).
- AI tools are not legal authors or copyright holders. See [AI_COLLABORATION.md](AI_COLLABORATION.md).
- The e8-simulator source code is separately licensed under MIT OR Apache-2.0 in the main repository.

## Contributing

Corrections to the monographs, captions, and visual gallery are welcome through the companion repository's issue tracker. See [CONTRIBUTING.md](CONTRIBUTING.md) and [GOVERNANCE.md](GOVERNANCE.md). Code and numerical-audit contributions belong in the main repository.

## Citation

See [CITATION.cff](CITATION.cff). Zenodo records: [Book DOI 10.5281/zenodo.25707690](https://doi.org/10.5281/zenodo.25707690) (concept: [10.5281/zenodo.25707689](https://doi.org/10.5281/zenodo.25707689)) · [Software DOI 10.5281/zenodo.25708334](https://doi.org/10.5281/zenodo.25708334) (concept: [10.5281/zenodo.25708333](https://doi.org/10.5281/zenodo.25708333)).

## Maintainer, support, and commercial inquiries

Maintained by [Jecision Digital Co., Ltd. (銡策數位有限公司)](https://jecision.com).

- **Community support:** best-effort for reproducible corrections and pull requests; there is no SLA.
- **Commercial licensing and collaboration:** for commercial licensing of the monographs or visual assets beyond CC BY-NC-SA 4.0, custom Rust/Lean scientific computing, or research collaboration, visit [jecision.com](https://jecision.com) or contact [dev@jecision.com](mailto:dev@jecision.com).
- **Scope:** the monographs, visual assets, and site are provided "AS IS", without warranties of any kind; this is a research and documentation project, not engineering certification or a commercial warranty. See the license files for the full terms.
