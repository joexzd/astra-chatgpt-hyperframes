# CASAHIVA Hybrid AI Video Studio

## Goal
Use the Windows laptop for project control, assets, editing, motion graphics and final MP4 encoding. Use a remote GPU service for photorealistic AI video generation. ChatGPT acts as the production planner and coding assistant; it does not itself execute a local GPU model.

## Hardware profile currently on record
- Windows 11
- NVIDIA GTX 1050, 4 GB VRAM
- System RAM: 8 GB

This machine is suitable for lightweight development and conventional video assembly, but is not a practical local host for current photorealistic video diffusion models. Do not attempt to install multi-10B video model weights locally on this machine.

## Architecture
1. **ChatGPT — production director:** briefs, German scripts, shot lists, prompts, copy, validation and code assistance.
2. **Comfy Cloud / Comfy API — remote generation:** run image-to-video or text-to-video workflows on managed GPUs. Start with a browser workflow; only move to an API after the quality/cost test.
3. **Local Windows laptop — finishing:** store approved assets, use HyperFrames/Remotion for layouts and motion graphics, FFmpeg for audio mix, subtitles, aspect ratios and H.264 MP4 export.
4. **GitHub — source of truth:** version code, prompt templates, workflow JSON exports and non-sensitive documentation. Never commit API keys, access tokens, private supplier documents or customer data.

## Initial generation workflow
- Start with one approved CASAHIVA product photo as the image reference.
- Generate a short 4–6 second test shot, not a full 20–30 second ad.
- Prefer image-to-video for product fidelity; avoid asking the model to redesign the item.
- Review product shape, handles, shelves, rails, proportions, shadows and cabinet placement frame-by-frame.
- Reject clips that morph, add parts, change materials, or invent product functions.
- Build the final ad from several approved short clips plus locally rendered titles, logo, German voiceover and licensed music.

## First cloud option
Comfy Cloud is the initial candidate because it runs ComfyUI workflows on managed GPUs in the browser. It requires an account and usage is credit/plan based. Do not enable a paid plan or purchase credits without explicit user approval. For a first test, check whether the account's free trial/credits are available and inspect current pricing before running a generation.

Official docs:
- https://docs.comfy.org/get_started/cloud
- https://docs.comfy.org/development/deploy/overview
- https://github.com/Comfy-Org/ComfyUI
- https://github.com/Wan-Video/Wan2.2
- https://github.com/Lightricks/LTX-2

## Local finishing stack
- Node.js 22 LTS (match the repository's existing project requirement)
- Existing pinned Hyperframes dependency
- FFmpeg
- Git for Windows
- Optional: VS Code

The existing GitHub Actions workflow renders on GitHub-hosted runners. That is a cloud render, not local rendering. For this hybrid plan, final assembly should run locally unless the user explicitly chooses GitHub Actions or another hosted renderer.

## Required outputs
- TikTok / Reels: 1080x1920 (9:16)
- Instagram feed: 1080x1350 (4:5)
- Landscape: 1920x1080 (16:9)
- H.264 MP4, yuv420p, faststart
- German voiceover and licensed music where included

## CASAHIVA asset rules
- Use only the original CASAHIVA logo and user-approved product photos.
- Do not use the generic organizer illustration as a factual depiction of a supplier product.
- Preserve the exact product design and dimensions from the approved reference.
- No invented claims, delivery promises, certifications, discounts or stock claims.
- The store remains single-unit dropshipping after a real customer order; do not assume advance inventory.

## Cost and approval gates
- Inspect cloud credits/pricing before generation.
- Never purchase credits, subscribe, or start a paid deployment without explicit confirmation.
- First test: one short clip only. Compare the output against the source photo before scaling production.
