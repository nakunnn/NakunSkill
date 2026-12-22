// Full-render harness untuk engine Jumat Kliwon (index.html).
// Renders frames 0..2099 (70.0s @ 30fps) into frames/ via canvas toDataURL.
// Usage (pc2, foreground):
//   RENDER_GPU=1 RENDER_EXECUTABLE="C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe" node tools/render-all.mjs [startFrame] [endFrame]
//   RENDER_OUT: output dir (default frames)
//   RENDER_PORT: HTTP server port (default 8144; set a different port per
//     worker when rendering in parallel so workers never collide)
//   RENDER_GPU=1: launch WITHOUT swiftshader flags so ANGLE uses the real GPU
//     (Iris Xe on pc2). Without it, software SwiftShader (slow).
//   RENDER_EXECUTABLE: browser executable (Brave on pc2).
// Resume: existing frames > 10000 bytes are skipped.
// (playwright di-resolve dari ../bridge-short/node_modules via symlink di VM,
//  atau dari node_modules di samping project di pc2)
import { chromium } from 'playwright';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const startFrame = parseInt(process.argv[2] || '0', 10);
const endFrame = parseInt(process.argv[3] || '2099', 10);
const FPS = 30;
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(projectRoot, process.env.RENDER_OUT || 'frames');
fs.mkdirSync(outDir, { recursive: true });

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  const filePath = path.join(projectRoot, urlPath === '/' ? 'index.html' : urlPath);
  if (!filePath.startsWith(projectRoot) || !fs.existsSync(filePath)) {
    res.writeHead(404); res.end('not found'); return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});
const PORT = parseInt(process.env.RENDER_PORT || '8144', 10);
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));

const useGpu = process.env.RENDER_GPU === '1';
const browser = await chromium.launch({
  ...(process.env.RENDER_EXECUTABLE ? { executablePath: process.env.RENDER_EXECUTABLE } : {}),
  args: useGpu
    ? ['--no-sandbox']
    : ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
console.log(`launch mode: ${useGpu ? 'GPU (ANGLE default)' : 'SwiftShader (software)'}`);
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
await page.goto(`http://127.0.0.1:${PORT}/index.html`, { waitUntil: 'load', timeout: 60000 });
const tReady0 = Date.now();
await page.waitForFunction(() => window.__ready === true, undefined, { timeout: 120000 });
console.log(`engine ready in ${((Date.now() - tReady0) / 1000).toFixed(1)}s`);
const err = await page.evaluate(() => window.__error || null);
if (err) { console.log('ENGINE ERROR:', err); await browser.close(); server.close(); process.exit(1); }

// Capture: engine draws everything into the single 2D canvas #cv
// (vignette, grain, flash all in-context; no CSS filter). toDataURL gives
// the exact pixels a screenshot would.
await page.evaluate(() => {
  const cv = document.getElementById('cv');
  window.__captureFrame = (t) => {
    window.renderAtTime(t);
    return cv.toDataURL('image/png');
  };
});

const t0 = Date.now();
let done = 0;
const total = endFrame - startFrame + 1;
for (let i = startFrame; i <= endFrame; i++) {
  const name = `frame-${String(i).padStart(4, '0')}.png`;
  const dest = path.join(outDir, name);
  if (fs.existsSync(dest) && fs.statSync(dest).size > 10000) { done++; continue; }
  const t = i / FPS;
  const dataUrl = await page.evaluate((tt) => window.__captureFrame(tt), t);
  fs.writeFileSync(dest, Buffer.from(dataUrl.split(',')[1], 'base64'));
  done++;
  if (done % 100 === 0 || i === endFrame) {
    const el = (Date.now() - t0) / 1000;
    console.log(`progress ${done}/${total} frames (frame ${i}) in ${el.toFixed(1)}s = ${(el / done).toFixed(3)}s/frame`);
  }
}
const totalS = (Date.now() - t0) / 1000;
console.log(`RENDER DONE: ${done} frames in ${totalS.toFixed(1)}s = ${(totalS / done).toFixed(3)}s/frame`);
await browser.close();
server.close();
