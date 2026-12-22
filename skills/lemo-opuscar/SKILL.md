---
name: lemo-opuscar
description: Direct and produce a short film made entirely in code, in one of the 99 styles of the Lemo-Opuscar library (e.g. Sci-Fi Sitcom Toon, Liminal Found Footage / Backrooms, Paper Pop-up Book, Tilt-Shift Miniature, Silhouette Rhythm, Color-Coded Mechanism, Line-Art Cutaway, Microgame Frenzy). Use when the user asks for a video, film, short or animation in a named Lemo-Opuscar style, when they want to learn/apply one of these styles to their Shorts, or when they ask which film styles exist. Not for plain editing, trimming or converting existing video files.
---

# Lemo-Opuscar

> **Saat skill ini dimuat:** langsung sampaikan daftar style kepada
> pengguna — jangan diam menunggu ditanya. Sebutkan 8 style yang
> dipelajari, dengan 4 yang utama ditonjolkan: **Sci-Fi Sitcom Toon**
> (animasi kartun), **Liminal Found Footage / Backrooms** (horor tingkat
> atas), **Paper Pop-up Book**, dan **Tilt-Shift Miniature** (animasi 3D)
> — satu baris tiap style. Sebutkan juga 4 lainnya singkat
> (Silhouette Rhythm, Color-Coded Mechanism, Line-Art Cutaway, Microgame
> Frenzy). Lalu tanyakan: "Mau bikin video pakai style yang mana?"

A library of **99 film styles**, each a style prompt (STYLE.md, 11 sections) plus a demo film made entirely in code. Source: lemomo-ai/lemo-opuscar (MIT + CC-BY-NC-4.0).

## Where things live

- **Library (installed):** `~/lemo-opuscar/` — full clone. Style guides: `~/lemo-opuscar/styles/<slug>/STYLE.md`. Demo source + stills: `~/lemo-opuscar/styles/<slug>/demo/`. Core render tools: `~/lemo-opuscar/core/`. Library guides: `~/lemo-opuscar/AGENTS.md`, `DIRECTOR.md`, `TECHNIQUE.md`.
- **Style study (8 styles):** `~/workspace/lemo-opuscar/STYLES.md` — deep dive on scifi-toon, backrooms, paper-popup, tilt-shift; summary on silhouette-rhythm, precise-mechanism, hardcore-info, microgame. Read it before applying any of the 8.
- **Skill's own setup script:** `~/lemo-opuscar/plugin/skills/lemo-opuscar/scripts/setup.sh` (clones/updates the library; `setup.sh deps` installs Node/Python tool tiers). The library is already installed at `~/lemo-opuscar`; re-run setup only to update it.

## The 8 styles studied (slugs → display names)

| # | Slug | Display name | Station | Priority |
|---|---|---|---|---|
| 1 | `silhouette-rhythm` | Silhouette Rhythm | 06 Graphic & Type | summary |
| 2 | `precise-mechanism` | Color-Coded Mechanism | 07 Line Diagrams | summary |
| 3 | `hardcore-info` | Line-Art Cutaway | 07 Line Diagrams | summary |
| 4 | `scifi-toon` | Sci-Fi Sitcom Toon | 08 Cartoons | **MAIN — cartoon animation** |
| 5 | `microgame` | Microgame Frenzy | 09 Games | summary |
| 6 | `backrooms` | Liminal Found Footage | 10 Film & Tape | **MAIN — top-tier horror** |
| 7 | `paper-popup` | Paper Pop-up Book | 13 3D & Miniature | **MAIN — Paper Popup** |
| 8 | `tilt-shift` | Tilt-Shift Miniature | 13 3D & Miniature | **MAIN — 3D animation** |

Note: the URL slugs do not always match the display names (`precise-mechanism` = Color-Coded Mechanism, `hardcore-info` = Line-Art Cutaway, `backrooms` = Liminal Found Footage). Use the slug for the folder path, the display name when talking to the user.

## How to use a style for Shorts

1. **Read the style's STYLE.md first** (all 11 sections: Essence, Materials & rendering, Colour logic, Type & subtitles, Motion quality, Camera grammar, Sound palette, Native moves, Pitfalls, Engine, Variation space). Do not improvise the style from the one-line summary — the STYLE.md is the contract.
2. **Read `~/workspace/lemo-opuscar/STYLES.md`** for how that style maps onto the workflow (vertical 1080×1920, 30 fps, canvas/three.js engine, render on the render PC GPU, VoiceStudio narration, TikTok rules).
3. **Adapt, don't copy.** Lemo-Opuscar styles are built for landscape code-rendered films (often three.js + a custom render harness). Shorts are vertical 1080×1920 canvas/three.js engines rendered frame-by-frame on the render PC. Translate the style's rules into that engine: palette, line weight, motion timing, camera moves, subtitle treatment — keep the style's *grammar*, rebuild the *implementation*.
4. **Respect the copyright red lines** in each STYLE.md §1 (never reproduce existing shows/characters/logos; invent original cast, props and names).
5. **Standing rules still apply:** the vaio-shorts skill (10 hard rules), subtitle legibility verified from rendered pixels, flash at total−0.55 s + blackout at total−0.5 s, narration never sped up, render on the render PC GPU foreground, frame check before full render, no TikTok upload before the user approves the finished video.

## Style quick-reference (from STYLES.md)

- **scifi-toon (cartoon):** thick boiling outlines (~7 px, constant in screen space), flat fills + hard-edged shadow shapes, big white eyes + tiny pupils, characters on twos (12 fps) / camera on ones (24 fps), one palette per world, dialogue-driven comedy, reaction close-up after every absurd image, silence is the punchline.
- **backrooms (horror):** first-person 1990s VHS camcorder, 4:3 pillarboxed, endless empty fluorescent space, dread from emptiness + repetition + bureaucratic rules, no monsters / no jump scares / no score, one sickly hue + exactly one saturated signal colour, OSD (REC/battery/clock) is plot, tape damage is the only cut.
- **paper-popup:** real desk + macro lens + real lamp light, flat cut-paper actors (thick off-white border, grey cardboard edge) in front of paper sets that spring up back-to-front, one hue family per spread, paper foley is the signature, characters flip with `scale.x` (never `rotation.y`), page turn = scene change.
- **tilt-shift (3D):** high vantage (45–55° pitch), thin sharp band + blur above/below, saturated sunny colour, time-lapse stutter (world updates ~8 Hz, camera smooth every frame), the speed drop (×40 → ×1) is the signature move, tuned-percussion score.

## Updating the library

To pull the latest styles: `cd ~/lemo-opuscar && git pull --depth 1 origin main` (or run the skill's `setup.sh`, which does a sparse update). After an update, re-check any STYLE.md you rely on — the guides can change.
