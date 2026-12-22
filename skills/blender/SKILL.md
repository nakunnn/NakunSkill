# Blender

Drive Blender on the pc2 through mcp-for-blender (see the
[Blender connector](~/workspace/custom-connectors/custom.blender/CONNECTOR.md)).
Blender must be running with a GUI on the pc2; its addon
listens on localhost:9876 and auto-starts on load.

## Director first

Every Blender task starts with the director workflow, adapted from
`blender-skills` (upstream repo cloned at
`~/workspace/blender-research/blender-skills`, 94 skills under
`.claude/skills/`):

1. **Analyze** — parse the request: asset type, purpose (hero / standard / background), target (game / cinematic / portfolio), platform, art style, animation needs.
2. **Plan** — pick the specialist skills and the pipeline order, set polycount / texture budgets and the export format, before touching Blender.
3. **Brief** — write a short production brief (what, measurements, materials, camera, deliverables).
4. **Execute** — drive all work via Blender MCP (`execute_blender_code`, `get_scene_info`, `look`), never narrate UI steps. Prefer one reviewed Python script per step; run it, then verify with `get_scene_info` / `look` before the next step.
5. **Validate** — run the checklists in `blender-skills/.claude/skills/blender-director/references/`: validation-checklist, visual-match-checklist, polycount-budgets, naming-conventions.
6. **Deliver** — save the .blend on the pc2, render a PNG, copy it back and show it.

## Specialist skills (upstream reference)

Read the matching skill under `~/workspace/blender-research/blender-skills/.claude/skills/<name>/SKILL.md`
before doing that kind of work, and follow its references:

- Modeling: blender-modeler, hard-surface, prop-artist, vehicle-artist, environment-artist, vegetation-artist, character-artist, creature-artist
- Production: sculpting, retopology, uv-workflow, materials, texture-workflow, hair-groom, cloth-sim, lookdev
- Technical: geometry-nodes, lighting, camera-cinematography, rendering, compositing, animation, rigging, vfx-fx, physics-sim
- Pipeline: procedural-modeling, scene-assembly, set-dressing, asset-optimization, lod-pipeline, collision-proxy, export-pipeline, unity-export, unreal-export, godot-export, qa-review, archviz
- Styles / worlds / genres: horror-style, lowpoly-style, anime-style, voxel-style, stylized-style, realistic-style, fantasy-worlds, sci-fi-punk-worlds, and the rest listed in the repo's SKILLS_GUIDE.md

## Reference images

When the user attaches a photo or concept art, follow
`blender-skills/.claude/skills/blender-director/references/reference-image-match.md`:
write a Reference Analysis first (form, proportions, materials,
colours, lighting, camera angle), match the camera before
micro-detail, then run a screenshot-comparison loop (see also the
[dream-loop skill](../dream-loop/SKILL.md)).

## Rules

- Think before acting; plan the full pipeline before touching Blender.
- Never skip validation before export. Name objects clearly, keep
  polycounts inside the budget, and keep the scene organized
  (collections per part).
- After a failed or timed-out write, inspect the scene before
  retrying: the first request may have completed.
- A render is the proof, not the code: show the PNG to the user.
