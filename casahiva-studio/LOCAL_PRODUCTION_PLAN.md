# CASAHIVA Local Production Plan (iPhone + ChatGPT + Claude)

## Decision
- Control: ChatGPT and Claude on iPhone.
- Runtime: local laptop only; no rented GPU and no hosted rendering.
- Deliverables: vertical 9:16 and horizontal 16:9 MP4.
- Ad formats: (A) cinematic product ads without a presenter; (B) German presenter/talking-head ads.

## Hardware constraint
The currently reported laptop has Windows 11, NVIDIA GTX 1050 with 4 GB VRAM, and 8 GB system RAM. This is not a practical machine for modern photorealistic text-to-video or image-to-video models, nor for large local avatar generation. Do not promise local Wan 2.2, LTX-2, or HunyuanVideo generation on this hardware. ComfyUI may run lightweight image workflows with reduced settings, but performance and compatibility will be limited.

## Existing repository state
The branch `casahiva-social-v1` already contains:
- `casahiva-studio/film.js`: a 1080x1920 Canvas composition using a product photo.
- `.github/workflows/casahiva-social.yml`: a GitHub Actions workflow that renders on `ubuntu-24.04` and encodes MP4 with FFmpeg.
Important: GitHub Actions is cloud rendering, not local rendering. It must not be used for a strict local-only production run.

## Proposed local-only architecture
1. Keep GitHub as source control and project handoff only.
2. On the Windows 11 laptop, install Git, Node.js 22 LTS, and FFmpeg.
3. Clone the repository and check out `casahiva-social-v1`.
4. Run HyperFrames locally with Node.js; encode with local FFmpeg.
5. Produce both aspect ratios from one authored project by parameterizing canvas dimensions/layout and rendering two compositions.
6. Keep source assets (logo, real supplier product photos, licensed music, voice track) in a clearly organized local assets folder. Never invent product functions or alter product appearance.
7. For voice, use a locally available German TTS voice only after checking its license. Alternatively, record a real German speaker locally. Do not use a hosted avatar/voice service if strict local-only operation is required.
8. For cinematic product ads, use the actual product images, controlled motion, typography, transitions, and licensed local footage. This is feasible locally; photorealistic AI-generated motion is not guaranteed.
9. For presenter ads, strict local-only means filming a real presenter or using a locally recorded presenter clip. A convincing AI avatar generator is not feasible on the current GPU/RAM.

## iPhone control model
- ChatGPT and Claude can prepare scripts, shot lists, prompts, captions, and code changes.
- GitHub stores versioned scripts and assets metadata.
- The iPhone cannot directly execute a process on the laptop merely by opening GitHub. For remote start/stop from iPhone, a secure local control bridge would need to be installed and explicitly configured on the laptop and phone. Do not expose an unauthenticated render server to the public internet.
- Until a secure bridge is set up, the user starts local commands on the laptop and uses GitHub to review changes.

## Local render commands (run on Windows PowerShell)
```powershell
git clone https://github.com/joexzd/astra-chatgpt-hyperframes.git
cd astra-chatgpt-hyperframes
git checkout casahiva-social-v1
npm ci
```

Then render using the repository's HyperFrames project configuration. Confirm the exact project directory and CLI flags against the installed package version before running. Encode PNG frames with local FFmpeg to H.264 MP4 (yuv420p, faststart). Do not trigger the GitHub Actions workflow for local-only output.

## Phased implementation
- Phase 1: verify laptop specs and install local prerequisites.
- Phase 2: run the existing HyperFrames composition locally and confirm a playable MP4.
- Phase 3: refactor the composition into reusable vertical and horizontal layouts.
- Phase 4: add real CASAHIVA logo/product images and a German voice track.
- Phase 5: build two templates: cinematic product spot and German presenter spot.
- Phase 6: only after local rendering is stable, consider a secure iPhone-to-laptop control bridge.

## Acceptance checks
- MP4 plays on iPhone and desktop.
- Vertical output is 1080x1920; horizontal output is 1920x1080.
- German voice is intelligible and synchronized.
- Product appearance and claims match supplied source images/specifications.
- Music, voice, footage, and any presenter likeness have commercial-use permission.
- No cloud GPU, hosted TTS/avatar, or GitHub Actions rendering is used in local-only mode.
