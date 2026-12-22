#!/usr/bin/env python3
r"""Blender MCP client over SSH via the Tailscale tunnel.

Blender's MCP server is mcp-for-blender (ahujasid/mcp-for-blender,
stdio NDJSON JSON-RPC 2.0). On the pc2 it is started with uvx:
  C:\Users\user\.local\bin\uvx.exe --python 3.11 mcp-for-blender --host localhost --port 9876
It talks over TCP to the Blender addon, which listens on
localhost:9876 inside Blender (addon auto-starts its server when
Blender loads; Blender must be running with a GUI - headless
`blender -b` never executes commands).

Muse runs this client on its own VM. The client spawns ssh to the
pc2 through the Tailscale tunnel proxy (port 3130, see
bin/proxy_connect.py) and speaks MCP to the remote uvx process
over that ssh stdio pipe. No credential is placed in a command
line, a file, or a log. The ssh key is ~/.ssh/id_ed25519.

Usage:
  python3 bin/client.py --user user --host <IP-TAILSCALE-PC-ANDA> list-tools
  python3 bin/client.py --user user --host <IP-TAILSCALE-PC-ANDA> call-tool \
      --name <tool> --arguments-file <path-to-json>
  python3 bin/client.py --local-command "python3 /tmp/mock.py" list-tools

Fill ALLOWED_TOOLS only after running list-tools against the real
pc2 and reading each tool's input schema. A tool not in the
list stays blocked. execute_blender_code runs arbitrary Python
inside Blender on the pc2: only run code you wrote or
reviewed for this task, and prefer get_scene_info / look to verify
before and after instead of re-running a write blindly.
"""
import argparse
import json
import os
import shlex
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
PROTOCOLS = {"2025-06-18", "2025-03-26", "2024-11-05"}
DEFAULT_HOST = "<IP-TAILSCALE-PC-ANDA>"
DEFAULT_USER = "user"
UVX = r"C:\Users\user\.local\bin\uvx.exe"

# Verified 2026-11-30 23:28 WIB against the live pc2 Blender
# (Blender 5.3.0, mcp-for-blender 2.0): tools/list returned 12 tools.
ALLOWED_TOOLS: set[str] = {
    "get_addon_status", "disable_telemetry", "get_scene_info",
    "execute_blender_code", "record_trajectory_feedback", "look",
    "generate_3d", "generate_gaussian_world", "generate_image",
    "generate_video", "search_assets", "import_asset",
}


class McpError(RuntimeError):
    pass


class StdioMcp:
    def __init__(self, proc):
        self.proc = proc
        self.seq = 0

    def send(self, method, params, *, notification=False):
        self.seq += 1
        msg = {"jsonrpc": "2.0", "method": method, "params": params}
        if not notification:
            msg["id"] = self.seq
            want_id = self.seq
        else:
            want_id = None
        line = (json.dumps(msg) + "\n").encode()
        try:
            self.proc.stdin.write(line)
            self.proc.stdin.flush()
        except BrokenPipeError as e:
            raise McpError("MCP server closed its stdin; check the remote command") from e
        if notification:
            return None
        return self._read_result(want_id)

    def _read_result(self, want_id):
        while True:
            raw = self.proc.stdout.readline()
            if not raw:
                raise McpError("MCP server closed stdout before answering")
            try:
                msg = json.loads(raw.decode())
            except ValueError:
                continue
            if not isinstance(msg, dict) or msg.get("jsonrpc") != "2.0":
                continue
            if msg.get("id") != want_id:
                continue
            if "error" in msg:
                raise McpError(f"MCP error: {msg['error']}")
            if "result" not in msg:
                raise McpError("MCP reply had no result")
            return msg["result"]

    def initialize(self):
        result = self.send("initialize", {
            "protocolVersion": "2025-06-18",
            "capabilities": {},
            "clientInfo": {"name": "muse-blender", "version": "1"},
        })
        protocol = result.get("protocolVersion")
        if protocol not in PROTOCOLS:
            raise McpError(f"unsupported MCP protocol version: {protocol!r}")
        self.send("notifications/initialized", {}, notification=True)
        return result

    def close(self):
        try:
            self.proc.stdin.close()
        except Exception:
            pass
        try:
            self.proc.terminate()
        except Exception:
            pass


def build_command(args):
    if args.local_command:
        return args.local_command.split()
    if not args.user:
        raise McpError("pass --user <windows-username> for the pc2")
    # Windows OpenSSH runs the remote command under cmd.exe, so set
    # env vars with `set` and chain with &&. uvx runs the MCP server.
    remote = (
        f'set DISABLE_TELEMETRY=true && set BLENDERMCP_NO_UPDATE_CHECK=1 && '
        f'"{UVX}" --python 3.11 mcp-for-blender --host localhost --port {args.port}'
    )
    proxy = f"python3 {shlex.quote(str(HERE / 'proxy_connect.py'))} %h %p"
    cmd = [
        "ssh",
        "-i", str(Path.home() / ".ssh" / "id_ed25519"),
        "-o", "StrictHostKeyChecking=accept-new",
        "-o", "ConnectTimeout=20",
        "-o", "BatchMode=yes",
        "-o", f"ProxyCommand={proxy}",
        f"{args.user}@{args.host}",
        remote,
    ]
    return cmd


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--host", default=DEFAULT_HOST)
    parser.add_argument("--user", default=os.environ.get("BLENDER_SSH_USER", DEFAULT_USER))
    parser.add_argument("--port", type=int, default=9876)
    parser.add_argument("--local-command", default="")
    parser.add_argument("--allow-any", action="store_true",
                        help="testing only: bypass ALLOWED_TOOLS")
    sub = parser.add_subparsers(dest="command", required=True)
    listing = sub.add_parser("list-tools")
    listing.add_argument("--cursor")
    calling = sub.add_parser("call-tool")
    calling.add_argument("--name", required=True)
    calling.add_argument("--arguments-file", type=Path, required=True)
    args = parser.parse_args()

    if args.command == "call-tool" and not args.allow_any and args.name not in ALLOWED_TOOLS:
        parser.error(
            "tool is not in ALLOWED_TOOLS yet. Run list-tools against "
            "the real pc2, read the schema, then add the exact name."
        )
    arguments = {}
    if args.command == "call-tool":
        arguments = json.loads(args.arguments_file.read_bytes())
        if not isinstance(arguments, dict):
            parser.error("arguments must be a JSON object")

    cmd = build_command(args)
    try:
        proc = subprocess.Popen(
            cmd, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
        )
    except OSError as e:
        print(f"error: could not start MCP transport: {e}", file=sys.stderr)
        return 1
    client = StdioMcp(proc)
    try:
        client.initialize()
        if args.command == "list-tools":
            params = {"cursor": args.cursor} if args.cursor else {}
            result = client.send("tools/list", params)
        else:
            result = client.send("tools/call", {"name": args.name, "arguments": arguments})
        print(json.dumps(result, ensure_ascii=False))
        return 1 if isinstance(result, dict) and result.get("isError") else 0
    except McpError as e:
        print(f"error: {e}", file=sys.stderr)
        try:
            err = proc.stderr.read().decode(errors="replace")
            if err.strip():
                print(f"remote stderr: {err.strip()[:2000]}", file=sys.stderr)
        except Exception:
            pass
        return 1
    finally:
        client.close()


if __name__ == "__main__":
    raise SystemExit(main())
