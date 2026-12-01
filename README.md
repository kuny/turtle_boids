# TURTLE BOIDS

[English](README.md) | [日本語](README.ja.md)

**A Study of Collective Life — Atelier Kame**

Individual freedom and collective order emerge from simple local rules. This is the second work in Atelier Kame's artificial life series: an independent project that carries over the visual layout and video pipeline of [TURTLE LIFE](https://kuny.github.io/turtle_life/).

## Getting started

You will need Node.js 22.12 or later, Python 3.10 or later, and FFmpeg (including ffprobe).

```sh
make setup
make sprites
make dev
```

Open the local URL printed in the terminal. The artwork view has no controls. Add `?dev=1` to adjust all parameters and choose **Apply & restart** to restart the experiment. Use `?seed=example` to set the seed in the artwork view. Changes made in the developer view apply only to the current page session.

```sh
make test
make build
make video
make video ARGS="--duration 15 --seed example --output output/example.mp4"
```

The default video is saved to `output/turtle-boids.mp4` (60 seconds, 1080×1920, 30 fps, H.264 / yuv420p). `make clean` removes the generated `dist/` and `output/` directories. Browser checks save a screenshot to `output/preview.png`.

## Sprites

In `turtle-boy/turtle-boy-spritesheet-v2.png`, row 1 (zero-based) contains eight right-running frames, and row 2 contains eight left-running frames. `scripts/extract-sprites.py` extracts the 192×208 cells and crops their transparent margins using a shared bounding box, producing sixteen 120×198 RGBA PNGs without altering the original artwork. All frames retain a common registration point and the original vertical running motion. `public/sprites/running.gif` previews both directions.

## Rules and observations

The simulation combines weighted separation, alignment, and cohesion steering forces, then applies speed and acceleration limits. Shortest displacements, neighbor searches, and position updates all account for toroidal boundaries. When two individuals occupy exactly the same position, their ID pair determines opposing separation directions. There is no leader or prescribed flock shape.

MEAN SPEED is measured in world units per second. ALIGNMENT is the magnitude of the average of the individuals' unit velocity vectors, ranging from 0 to 1. An individual with zero velocity contributes a zero vector but is still included in the population denominator. Separation does not guarantee that individuals never overlap.

Defaults are defined in `src/config.ts`: 120 individuals; a 928×1320 world; sprite height 38; neighbor radius 105; separation distance 36; separation/alignment/cohesion weights of 1.6/0.85/0.65; maximum speed 72; maximum acceleration 65; dt = 1/60; and 11 animation frames per second at maximum speed. Sprite height is measured in world units, and the whole world is scaled uniformly to fit the display. Neighbor searches take O(N²) time, so larger populations require more computation. The developer view allows up to 1000 individuals.

## Reproducibility

The same configuration, seed, and JavaScript execution environment produce the same sequence of states and running animation phases. All individuals update simultaneously from the previous state. Neighbor contributions are summed in ID order, so results do not depend on array order. Rendering does not modify simulation state.

Video frame n displays tick `floor((n / 30) / dt)`. Export does not use real-time timers. Running animation phases also accumulate from speed at each fixed tick. Seeking backward recomputes the simulation from its initial state. Live playback accumulates elapsed time but caps catch-up after a long pause at 250 ms.

Byte-for-byte equality of images or MP4 files across environments is not guaranteed: JavaScript engines may differ in trigonometric and floating-point calculations, browsers and operating systems may differ in font and Canvas rendering or PNG compression, and FFmpeg versions may differ in encoding. Playwright compares rendered frame output within the same browser.

## GitHub Pages

`.github/workflows/pages.yml` runs tests, browser checks, and a production build before deploying on pushes to main. In the repository settings, select **Settings → Pages → Source → GitHub Actions**. A relative base path supports deployment under a repository subdirectory.

Live artwork: [TURTLE BOIDS](https://kuny.github.io/turtle_boids/).

See [DESIGN.md](DESIGN.md) for the design and [docs/qiita.md](docs/qiita.md) for the article draft (both in Japanese).
