# dream-loop

Build something to a very high level of graphical fidelity by
closing a loop against a target image. Adapted from achimala/dream-loop
(upstream repo cloned at `~/workspace/blender-research/dream-loop`).

Use when the user says "dream loop", or asks for a 3D scene / product
built to match a reference image as closely as possible.

## The loop (Pro workflow — Muse builds, a subagent judges)

Prerequisites: a target image, image generation, vision, subagents.
Muse has all three.

1. **Lock the target.** If the user supplied a target image, use it
   directly (store it as `.dream-loop/target.png` in the work folder).
   Otherwise generate it first: prompt the image model for a realistic
   target screenshot, not "concept art" — an exact, realistic target
   to match down to the pixel. If there is an existing product, capture
   its current screenshot and generate a refined version of it, so the
   target is an improvement, not a divergence.
2. **First pass.** Build in Blender via MCP (preferred) or Blender
   Python scripting — see the [Blender skill](../blender/SKILL.md).
   For 3D assets, consult the upstream
   `dream-loop/references/pro-mode/assets-3d.md` before deciding
   between procedural modeling, downloaded assets, or generated models.
3. **Test and validate** the result yourself; make sure it works and
   looks as intended. Capture a screenshot / render of the current state.
4. **Judge.** Spawn a fresh subagent with a clean context as an
   independent judge. Give it the latest screenshot, the target image,
   and the previous round's screenshot and verdict if any, with this
   rubric (score each, fractional allowed, be nitpicky and specific):
   - **Composition (0-3):** camera, framing, layout, position and scale of every major component vs the target.
   - **Lighting (0-3):** colour palette, exposure, shadows, contrast, atmosphere, reflections, glows; not too dark or too light vs the target.
   - **Materials (0-3):** every surface looks right — texture, roughness, translucency, wetness; nothing blocky, plasticky or fake unless the target is too.
   - **Details (0-1):** fine-toothed comb; every tiny speck and detail.
   Total out of 10. The judge lists every gap and blocker with an
   actionable fix. No vague feedback like "this looks fake" — name
   exactly what gives that impression and how to fix it.
5. **Fix** every item on the judge's list carefully, re-test, re-render.
6. **Evaluate exit criteria.** If exit, stop and show the user the
   latest screenshot. If not, return to step 3 and loop.

## Exit criteria

- **Score >= 8 and performance acceptable:** done. Show the latest screenshot and ask if the user wants more iterations.
- **Score >= 8 but performance unacceptable:** optimize, lossless wins first, then minimal visual impact. Re-judge after optimizing.
- **Stall approaching:** best score hasn't improved by a full point in 2 rounds, or the judge named the same gap 2 times in a row. Stop incremental tweaks; rethink the whole approach / scene (assets, placement, lighting rework) and try a dramatic change.
- **Stalled:** the dramatic change didn't work; the judge gave the same score or worse. Stop and ask the user whether the current state is good enough or something is significantly off.
- **None of the above:** continue looping.

## Time budget

If the user gives a time budget, record the start time after locking
target.png and check the clock between rounds. Don't degrade visual
fidelity to hit the budget — better to hit the limit with meaningful,
beautiful progress than with something roughly complete but ugly. If no
budget was given, run until an exit criterion hits, and warn that this
may consume a lot of tokens.

## Working folder

Create and use a `.dream-loop` folder for working context / files, and
gitignore it. Store the target as `.dream-loop/target.png` and each
round's render as `.dream-loop/round-N.png`.
