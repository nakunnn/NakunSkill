# Blender

- Blender is run on the pc2 through mcp-for-blender (ahujasid/mcp-for-blender, addon v2.0, protocol 17). The addon inside Blender listens on localhost:9876 and auto-starts its server when Blender loads (blendermcp_auto_start_server, default true). The MCP server runs on the pc2 with uvx and forwards to that socket.

- Muse reaches it over SSH through the Tailscale tunnel. The helper is `~/workspace/custom-connectors/custom.blender/bin/client.py`. It spawns ssh to the pc2 and speaks MCP JSON-RPC 2.0 over stdio to the remote uvx process:
  `C:\Users\user\.local\bin\uvx.exe --python 3.11 mcp-for-blender --host localhost --port 9876`

- The pc2 in this tailnet is <NAMA-PC-ANDA>, renamed "render", <IP-TAILSCALE-PC-ANDA>, SSH user `user`. Blender 5.3.0 is at `C:\Program Files\Blender Foundation\Blender 5.3\blender.exe`. uv 0.13.10 is at `C:\Users\user\.local\bin`. The addon is installed at `C:\Users\user\AppData\Roaming\Blender Foundation\Blender\5.3\scripts\addons\blender_mcp.py` and enabled in user preferences.

## Connect

- Join Tailscale first with `/opt/hatch/bin/tailscale status` and confirm it says Connected.

- On the pc2, install uv with the official Astral installer, then `uvx --python 3.11 mcp-for-blender install-addon` (run the console as UTF-8: the installer's result message contains a → arrow that fails to print on a cp1252 console). Enable the addon headlessly with `blender --background --python enable-blender-mcp.py` (see `~/workspace/blender-research/enable-blender-mcp.py`), which prints `MCPFB_ENABLED True`.

- Blender must be running with a GUI for MCP commands to execute; headless `blender -b` never executes commands (per the server source). The addon auto-starts its server on load, so just opening Blender is enough. Check the server with `Test-NetConnection 127.0.0.1 -Port 9876` on the pc2.

- Blender started from an SSH session runs in session 0: its MCP server works, but its window is invisible on the user's screen. For the user to watch live, they must open Blender themselves on the pc2 (their console session), so the visible Blender is the one holding port 9876. A Blender opened before the addon was enabled must be restarted to pick the addon up.

## List tools

- Run a harmless read first to prove access:

```text
python3 ~/workspace/custom-connectors/custom.blender/bin/client.py --user user --host <IP-TAILSCALE-PC-ANDA> list-tools
```

- The tools verified live against pc2 on 2026-11-30 23:28 WIB (tools/list returned 12 tools, saved in tools.json beside this doc) are in ALLOWED_TOOLS in `bin/client.py`: get_addon_status, disable_telemetry, get_scene_info, execute_blender_code, record_trajectory_feedback, look, generate_3d, generate_gaussian_world, generate_image, generate_video, search_assets, import_asset.

## Call a tool

- Write the arguments as one JSON object in a workspace file, with no credential in it.

```text
python3 ~/workspace/custom-connectors/custom.blender/bin/client.py --user user --host <IP-TAILSCALE-PC-ANDA> call-tool --name <tool> --arguments-file <path-to-json>
```

- `execute_blender_code` runs arbitrary Python inside Blender on the pc2. Only run code written or reviewed for the current task. A transport success is not a tool success: the client exits with status 1 when the result carries isError.

- After a failed or timed out write, check the scene with get_scene_info / look before trying again, because the first request may have completed (Blender runs commands one at a time on its main thread; a long render or import cannot be interrupted, and the server waits up to 180s).

- Renders: prefer `execute_blender_code` with `bpy.ops.render.render()` writing to a path under an automation folder on the pc2, then copy the PNG back with scp. Viewport checks use the `look` tool.

## Recover from errors

- SSH closed or timed out means check Tailscale status, check the pc2 is online, and check OpenSSH Server is running with automatic startup.

- MCP connect failure ("Blender didn't answer" / port 9876 closed) means Blender is not running on the pc2, or it was opened before the addon was enabled: restart Blender on the pc2 and check the port again.

- MCP error means read the error text and the remote stderr the client prints, then fix the arguments and try once with a fresh check of the scene.

## Limits

- The addon only listens on localhost on the pc2, so MCP only works through the ssh pipe, never directly over the network.

- Blender 5.3.0, addon requires Blender >= 3.0. Telemetry is disabled (DISABLE_TELEMETRY=true).

- Lamp built and rendered live on pc2 (rounds 1-2, 2026-11-30 23:30-23:37 WIB). Round 1 scored 4/10 from the dream-loop judge; round 2 fixed proportions, straight bottom edge, black ring and warm background. Round 2 verdict still pending when pengguna reported Blender not responding.

## Related skills

- [Blender](~/workspace/custom-skills/blender/SKILL.md) for how to model with Blender through this connector, including the blender-director pipeline from blender-skills.
- [dream-loop](~/workspace/custom-skills/dream-loop/SKILL.md) for the target-image → build → critic-judge loop.
- Upstream references cloned at `~/workspace/blender-research/`: mcp-for-blender, blender-skills (94 skills), dream-loop.
