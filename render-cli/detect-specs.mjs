// detect-specs.mjs — detect the specs of the machine this runs on.
// CLI-only, machine-readable: `node detect-specs.mjs` prints one JSON object.
// Used by render-farm.mjs (import { detectSpecs }) and usable standalone.
//
// Windows: PowerShell Get-CimInstance Win32_Processor / Win32_ComputerSystem /
// Win32_VideoController. Anywhere else (or when PowerShell is unavailable):
// Node os.cpus() / os.totalmem(). GPU detection on non-Windows is best-effort
// (lspci when present); unknown GPU is treated as integrated (conservative).
import os from 'node:os';
import { execFileSync } from 'node:child_process';

const INTEGRATED_RE = /iris|uhd|intel.*hd|vega|radeon.*vega|apple/i;
const DISCRETE_RE = /nvidia|geforce|rtx|gtx|quadro|radeon rx|rx \d{4}|arc a\d/i;

function gb(bytes) {
  return Math.round((bytes / 1024 ** 3) * 10) / 10;
}

function classifyGpu(name) {
  // Integrated GPU cap dinaikkan 2 -> 4 (2026-12-04, v3.13): tiap worker
  // adalah JS single-thread + 1 instance Brave, jadi 4 worker di mesin
  // 4c/8t memakai ~50% CPU, bukan 100% — Iris Xe hanya compositing,
  // bukan bottleneck utama. Caveat: di scene berat, 4 worker bisa saling
  // berebut (per-frame melambat, seperti Wayang Kulit 0,259 -> 0,321
  // dtk/frame), tapi throughput total tetap naik dibanding 2 worker.
  // GPU yang tidak dikenali diperlakukan sebagai integrated (sama, cap 4).
  if (!name) return { gpu: 'unknown', integrated: true, gpuCap: 4 };
  if (DISCRETE_RE.test(name)) return { gpu: name, integrated: false, gpuCap: 4 };
  // Integrated Intel/AMD iGPU, or anything unrecognised: cap at 4.
  return { gpu: name, integrated: true, gpuCap: 4 };
}

function psJson(cmd) {
  const out = execFileSync(
    'powershell',
    ['-NoProfile', '-NonInteractive', '-Command', `${cmd} | ConvertTo-Json -Compress`],
    { encoding: 'utf8', timeout: 30000, stdio: ['ignore', 'pipe', 'ignore'] },
  ).trim();
  if (!out) return null;
  return JSON.parse(out);
}

function detectWindows() {
  try {
    const cpu = psJson(
      'Get-CimInstance Win32_Processor | Select-Object -First 1 Name, NumberOfCores, NumberOfLogicalProcessors',
    );
    const sys = psJson('Get-CimInstance Win32_ComputerSystem | Select-Object TotalPhysicalMemory');
    const vids = psJson('Get-CimInstance Win32_VideoController | Select-Object Name');
    const list = Array.isArray(vids) ? vids : vids ? [vids] : [];
    const gpuName = list.map((v) => v.Name).filter(Boolean).join(', ') || null;
    return {
      cpu: {
        model: cpu?.Name?.trim() || null,
        cores: cpu?.NumberOfCores || os.cpus().length,
        logical: cpu?.NumberOfLogicalProcessors || os.cpus().length,
      },
      ramGB: sys?.TotalPhysicalMemory ? gb(Number(sys.TotalPhysicalMemory)) : gb(os.totalmem()),
      gpuName,
    };
  } catch {
    return null; // fall through to the Node fallback below
  }
}

function detectLinuxGpu() {
  try {
    const out = execFileSync('lspci', [], { encoding: 'utf8', timeout: 10000, stdio: ['ignore', 'pipe', 'ignore'] });
    const line = out.split('\n').find((l) => /VGA|3D controller/i.test(l));
    if (line) return line.split(': ').slice(1).join(': ').trim() || null;
  } catch { /* lspci not present — fall through */ }
  return null;
}

/** Recommend a worker count for this machine (conservative by default).
 *  RAM: each worker (browser + Node) needs ~3 GB  -> floor(ramGB / 3)
 *  CPU: each worker uses ~1 core                 -> logicalCores - 1 (leave 1 for the OS/agent)
 *  GPU: integrated GPU caps at 4, discrete at 4.
 *  workers = max(1, min(ramWorkers, cpuWorkers, gpuCap)).
 *  `maxWorkers` optionally caps further (e.g. never more than the number of
 *  videos, or the number of frame chunks). */
export function recommendWorkers(specs, maxWorkers = Infinity) {
  const ramWorkers = Math.max(1, Math.floor(specs.ramGB / 3));
  const cpuWorkers = Math.max(1, specs.cpu.logical - 1);
  const gpuCap = specs.gpuCap;
  const capped = Math.min(ramWorkers, cpuWorkers, gpuCap, maxWorkers);
  const workers = Math.max(1, capped);
  const binding =
    workers === ramWorkers ? 'ram'
    : workers === cpuWorkers ? 'cpu'
    : workers === gpuCap ? 'gpu'
    : 'task';
  const reason =
    binding === 'ram' ? `RAM-bound: ${specs.ramGB} GB / 3 GB per worker = ${ramWorkers} workers`
    : binding === 'cpu' ? `CPU-bound: ${specs.cpu.logical} logical cores - 1 reserved = ${cpuWorkers} workers`
    : binding === 'gpu' ? `GPU-bound: ${specs.integrated ? 'integrated' : 'discrete'} GPU caps at ${gpuCap} workers`
    : `task-bound: only ${maxWorkers} parallel unit(s) available`;
  return { workers, reason, limits: { ramWorkers, cpuWorkers, gpuCap } };
}

export function detectSpecs() {
  let base = null;
  if (process.platform === 'win32') base = detectWindows();
  if (!base) {
    base = {
      cpu: {
        model: os.cpus()[0]?.model?.trim() || null,
        cores: os.cpus().length,
        logical: os.cpus().length,
      },
      ramGB: gb(os.totalmem()),
      gpuName: process.platform === 'linux' ? detectLinuxGpu() : null,
    };
  }
  const gpu = classifyGpu(base.gpuName);
  const specs = {
    platform: process.platform,
    cpu: base.cpu,
    ramGB: base.ramGB,
    gpu: gpu.gpu,
    integrated: gpu.integrated,
    gpuCap: gpu.gpuCap,
  };
  const rec = recommendWorkers(specs);
  return { ...specs, workers: rec.workers, reason: rec.reason, limits: rec.limits };
}

// CLI: print specs + recommended worker count as a single JSON object.
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log(JSON.stringify(detectSpecs(), null, 2));
}
