#!/usr/bin/env python3
"""HTTP CONNECT proxy helper for ssh ProxyCommand.

Usage (from ssh):
  ssh -o ProxyCommand="python3 <this file> %h %p" user@host

Reads the runtime proxy from HTTPS_PROXY (or https_proxy). Only the
port is changed to 3130, which selects the Tailscale tunnel, per the
Tailscale connector doc. The proxy credential is read from the
environment and never printed, logged, or placed in a command line.
"""
import base64
import os
import select
import socket
import sys
import urllib.parse


def main():
    if len(sys.argv) != 3:
        print("usage: proxy_connect.py <host> <port>", file=sys.stderr)
        return 2
    target_host, target_port = sys.argv[1], int(sys.argv[2])
    proxy_url = os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy")
    if not proxy_url:
        print("HTTPS_PROXY is not set", file=sys.stderr)
        return 1
    parsed = urllib.parse.urlsplit(proxy_url)
    proxy_host = parsed.hostname
    proxy_port = 3130
    if not proxy_host:
        print("HTTPS_PROXY has no host", file=sys.stderr)
        return 1
    sock = socket.create_connection((proxy_host, proxy_port), timeout=30)
    try:
        auth = ""
        if parsed.username:
            raw = parsed.username
            if parsed.password:
                raw += ":" + parsed.password
            auth = "Proxy-Authorization: Basic " + base64.b64encode(raw.encode()).decode() + "\r\n"
        req = (
            f"CONNECT {target_host}:{target_port} HTTP/1.1\r\n"
            f"Host: {target_host}:{target_port}\r\n"
            f"{auth}\r\n"
        )
        sock.sendall(req.encode())
        buf = b""
        while b"\r\n\r\n" not in buf:
            chunk = sock.recv(4096)
            if not chunk:
                print("proxy closed the connection", file=sys.stderr)
                return 1
            buf += chunk
        status_line = buf.split(b"\r\n", 1)[0].decode("iso-8859-1", "replace")
        if " 200 " not in status_line:
            print(f"proxy CONNECT failed: {status_line}", file=sys.stderr)
            return 1
        # Forward bytes between stdin/stdout and the socket with
        # os.read/os.write so small interactive chunks are not held
        # back waiting for a full buffer.
        sock.setblocking(False)
        stdin_fd = sys.stdin.fileno()
        stdout_fd = sys.stdout.fileno()
        sock_fd = sock.fileno()
        stdin_open = True
        sock_open = True
        while stdin_open or sock_open:
            rlist = []
            if stdin_open:
                rlist.append(stdin_fd)
            if sock_open:
                rlist.append(sock_fd)
            if not rlist:
                break
            readable, _, _ = select.select(rlist, [], [], 30)
            if not readable:
                continue
            if stdin_fd in readable:
                try:
                    data = os.read(stdin_fd, 16384)
                except OSError:
                    data = b""
                if not data:
                    stdin_open = False
                    try:
                        sock.shutdown(socket.SHUT_WR)
                    except OSError:
                        pass
                else:
                    try:
                        sock.sendall(data)
                    except OSError:
                        sock_open = False
            if sock_fd in readable:
                try:
                    data = sock.recv(16384)
                except BlockingIOError:
                    data = None
                except OSError:
                    data = b""
                if data:
                    try:
                        os.write(stdout_fd, data)
                    except OSError:
                        break
                elif data == b"":
                    sock_open = False
        return 0
    finally:
        try:
            sock.close()
        except Exception:
            pass


if __name__ == "__main__":
    raise SystemExit(main())
