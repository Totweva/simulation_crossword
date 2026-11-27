# CROSSROADS — The Life You Choose

An interactive African cinematic life simulation. Phase 2: Playable Vertical Slice.

**Created by Kenneth Ojimba**

## What This Is

A fully playable browser-based life simulation. One character (Chinedu Okafor), four chapters (ages 0–25), two reachable endings, procedural music and atmosphere. No backend, no dependencies, no build step.

## What This Is NOT

This is **Phase 2** of an eight-phase build. The full game will include four characters, seven chapters, and ten endings. Phases 3–8 are not yet built. The "About" panel in-game explains this honestly.

## Run Locally

1. Install **Live Server** in VS Code (Extensions → search "Live Server" by Ritwick Dey).
2. Right-click `index.html` → **Open with Live Server**.
3. Click **Begin Experience** (required for browser audio activation).
4. Choose **Begin a New Life** → **Chinedu**.

## Deploy to GitHub Pages

1. Create a public GitHub repo.
2. Push all files to `main`.
3. Settings → Pages → Source: `main` / `root` → Save.
4. Live at `https://<username>.github.io/<repo>/`.

## Deploy to Vercel

1. [vercel.com](https://vercel.com) → sign in with GitHub.
2. New Project → Import the repo.
3. Framework Preset: **Other**. No build command.
4. Deploy.

## Deploy to itch.io

1. Zip the contents of this folder (index.html must be at the ZIP root).
2. [itch.io](https://itch.io) → Dashboard → Create new project.
3. Kind of project: **HTML**. Upload the ZIP.
4. Set viewport size (e.g. 1280 × 800), check "Fullscreen button".
5. Save & view page.

## Save Data

Saves are stored in your browser's localStorage. They do not leave your device. Clearing browser data deletes saves.

## Customize

All story content lives in the `STORY` array near the top of `script.js`. All character stats live in the `CHAR` object. Nothing else needs editing to change the narrative.

## Credit

Created by Kenneth Ojimba. All visual and audio content is procedurally generated — no stock assets, no paid APIs.