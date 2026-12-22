// scaffold.mjs — `init` command for render-cli: scaffold a new video project.
// Creates <baseDir>/<slug>/ with a minimal working engine (index.html),
// template timings.js, SCRIPT.md, a verbatim copy of tools/render-all.mjs,
// and a beginner README with the next steps.
// No live voice API is called here. No new npm dependencies; node: builtins only.
// Deterministic: the template engine uses a seeded PRNG only.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function fail(what, why, fix) {
  throw new Error(`WHAT: ${what}. WHY: ${why}. FIX: ${fix}.`);
}

/* ------------------------------------------------------------------ */
/* Style presets                                                       */
/* ------------------------------------------------------------------ */

export const STYLES = {
  'bayang-malam': {
    label: 'Bayang Malam (horor 2D flat gaya wayang)',
    palette: { bg: '#000000', bg2: '#202020', accent: '#E8A33D', text: '#FFFFFF', dialogue: '#E8B84B', ground: '#0F0A06' },
    subtitle: { font: 'Georgia, "Times New Roman", serif', caps: false, size: 46 },
    character: 'wayang',
    overlay: 'vignette-heavy',
    pillarbox: false,
    sceneBgs: ['#000000', '#0A0805', '#000000', '#0D0906', '#000000', '#080604', '#000000', '#000000'],
    sceneTitles: ['Hook', 'Peringatan', 'Tanda pertama', 'Tanda kedua', 'Tanda ketiga', 'Twist', 'Penutup dingin', 'Pertanyaan'],
    premise: 'Di sebuah desa, ada satu larangan yang tak pernah ditulis — dan satu malam ketika larangan itu diuji.',
    synopsis: 'Seorang tokoh pulang ke desa dan menemukan satu larangan lama yang masih dijaga. Malam itu, larangan itu dilanggar — pelan, tanpa suara — dan yang datang menagih bukan sosok yang bisa dilihat, melainkan sesuatu yang sudah lama menunggu di balik kebiasaan sehari-hari.',
    s1: ['Di desaku, ada satu malam dalam sebulan...', 'di mana tak seorang pun boleh mengetuk pintu.'],
    k1: 'Di desaku, ada satu malam dalam sebulan, di mana tak seorang pun boleh mengetuk pintu.',
    notes: [
      'Satu twist saja per video — cocok untuk Shorts 60-70 detik.',
      'Tidak ada jump scare, tidak ada teriakan. Horornya dari suara yang dikenal tapi orangnya tidak mungkin ada.',
      'Dialog berwarna emas, narasi putih — pembaca langsung tahu mana narasi, mana yang diucapkan.',
      'Pacing SANGAT lambat: held shot panjang, jeda hening, subtitle serif tanpa pill.',
      'Ending menggantung (cliffhanger) — bisa dilanjut episode 2.',
    ],
  },
  kacaurus: {
    label: 'Kacaurus (kartun blocky kepala besar, hangat)',
    palette: { bg: '#FFF3D6', bg2: '#FFE9B8', accent: '#FF8A3D', text: '#2B2118', dialogue: '#D9481C', ground: '#F5D9A0' },
    subtitle: { font: 'Arial Black, Arial, sans-serif', caps: true, size: 52 },
    character: 'blocky',
    overlay: 'none',
    pillarbox: false,
    sceneBgs: ['#FFF3D6', '#FFE9B8', '#FFF3D6', '#FFE1A8', '#FFF3D6', '#FFDF9E', '#FFF3D6', '#FFF3D6'],
    sceneTitles: ['Hook', 'Masalah muncul', 'Rencana', 'Gagal lucu', 'Coba lagi', 'Twist', 'Pelajaran', 'Penutup'],
    premise: 'Seorang anak menemukan satu benda sehari-hari yang ternyata punya aturan aneh — dan aturan itu mengubah harinya.',
    synopsis: 'Tokoh utama menghadapi satu masalah kecil yang terasa besar: benda yang hilang, janji yang hampir lupa, atau tugas yang tidak selesai. Ia mencoba jalan pintas, gagal dengan cara yang lucu, lalu menemukan solusi sederhana yang ternyata ada di depan mata sejak awal.',
    s1: ['KARTU UJIANKU HILANG!', 'DAN UJIANNYA... BESOK PAGI.'],
    k1: 'Kartu ujianku hilang! Dan ujiannya, besok pagi.',
    notes: [
      'Karakter blocky kepala besar, mata besar + blush — ekspresi dibesar-besarkan.',
      'Subtitle BOLD ALL-CAPS dengan chip pembicara, kamera dekat eye-level.',
      'Palet hangat dan jenuh: krem, oranye, cokelat muda.',
      'Komedi dari kegagalan rencana, bukan dari ejekan — tokohnya tetap disukai penonton.',
      'Satu pelajaran sederhana di akhir, disampaikan singkat.',
    ],
  },
  herwanto: {
    label: 'Herwanto (explainer gelap, tegas, dot grid)',
    palette: { bg: '#0A1628', bg2: '#0E2138', accent: '#22D3EE', text: '#F1F5F9', dialogue: '#7DD3FC', ground: '#0B1B30' },
    subtitle: { font: 'Arial, Helvetica, sans-serif', caps: false, size: 46 },
    character: 'presenter',
    overlay: 'dotgrid',
    pillarbox: false,
    sceneBgs: ['#0A1628', '#0C1B31', '#0A1628', '#0D1E36', '#0A1628', '#0B1A2E', '#0A1628', '#0A1628'],
    sceneTitles: ['Hook', 'Masalah', 'Fakta 1', 'Fakta 2', 'Fakta 3', 'Bukti', 'Kesimpulan', 'Ajakan'],
    premise: 'Satu hal yang terlihat biasa ternyata menyimpan cara kerja yang mengejutkan — dan cara memanfaatkannya sederhana.',
    synopsis: 'Video ini menjelaskan satu topik dengan langkah yang jelas: masalahnya dulu, lalu tiga fakta kunci yang bisa dicek sendiri, satu bukti nyata, dan kesimpulan singkat yang bisa langsung dipakai penonton hari ini juga.',
    s1: ['Kamu kira ini cuma butuh aplikasi mahal?', 'Ternyata bisa dari alat yang sudah kamu punya.'],
    k1: 'Kamu kira ini cuma butuh aplikasi mahal? Ternyata bisa dari alat yang sudah kamu punya.',
    notes: [
      'Satu ide per adegan — jangan menumpuk tiga poin dalam satu subtitle.',
      'Judul adegan BOLD di atas, subtitle jelas di bawah, aksen cyan untuk angka dan kata kunci.',
      'Dot grid halus di latar, bukan gambar ramai — fokus tetap ke teks dan presenter.',
      'Setiap klaim harus bisa dicek: sebut sumber atau cara mengeceknya.',
      'Akhiri dengan satu ajakan yang jelas, bukan tiga ajakan sekaligus.',
    ],
  },
  backrooms: {
    label: 'Backrooms (VHS found-footage, kuning sakit, 4:3)',
    palette: { bg: '#C8B86A', bg2: '#B3A45C', accent: '#E8E0A0', text: '#1A1A10', dialogue: '#FFF8C0', ground: '#9A8A4A' },
    subtitle: { font: '"Courier New", Courier, monospace', caps: false, size: 44 },
    character: 'silhouette',
    overlay: 'vhs',
    pillarbox: true,
    sceneBgs: ['#C8B86A', '#BFB26A', '#C8B86A', '#B5A85E', '#C8B86A', '#ADA05A', '#C8B86A', '#C8B86A'],
    sceneTitles: ['Masuk', 'Lorong pertama', 'Suara langkah', 'Pintu yang salah', 'Ruangan kosong', 'Sosok', 'Lari', 'Rekaman berakhir'],
    premise: 'Seseorang tersesat ke ruang kuning tanpa ujung — dan kamera yang merekamnya tidak pernah dimatikan.',
    synopsis: 'Kamera menyala di ruangan kuning yang lembap dan berdengung. Tokoh berjalan menyusuri lorong yang semuanya sama, mendengar langkah yang bukan miliknya, dan menemukan satu pintu yang tidak boleh dibuka. Rekaman berakhir sebelum ia sempat keluar.',
    s1: ['Aku tidak sengaja masuk ke sini.', 'Dindingnya kuning. Semua lorongnya sama.'],
    k1: 'Aku tidak sengaja masuk ke sini. Dindingnya kuning. Semua lorongnya sama.',
    notes: [
      'Suasana dari gambar, bukan dari kata: lorong kosong, dengung, lampu berkedip.',
      'Subtitle monospace seperti teks di layar kamera lama.',
      'OSD VHS: REC berkedip + jam beku 23:47 — jangan diubah, itu ciri gaya ini.',
      'Rasio 4:3 di tengah layar 9:16 (pillarbox hitam di kiri-kanan).',
      'Sosok jauh di ujung lorong, jangan pernah close-up — yang menakutkan adalah jaraknya.',
    ],
  },
};

export const STYLE_NAMES = Object.keys(STYLES);

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const SCENE_STARTS = [0, 8, 18, 30, 39, 51, 57, 65];
const TOTAL = 70.0;

function titleCaseSlug(slug) {
  return slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

function varName(slug) {
  return slug.toUpperCase().replace(/-/g, '_') + '_TIMINGS';
}

function escJson(s) {
  return JSON.stringify(s);
}

/* ------------------------------------------------------------------ */
/* index.html — minimal working engine                                 */
/* ------------------------------------------------------------------ */

function buildIndexHtml({ slug, title, styleKey, style }) {
  const VAR = varName(slug);
  const styleJson = JSON.stringify(style, null, 2);
  return `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>${title} — engine</title>
<style>
  html, body { margin:0; padding:0; background:#000; width:1080px; height:1920px; overflow:hidden; }
  #cv { display:block; width:1080px; height:1920px; }
</style>
</head>
<body>
<canvas id="cv" width="1080" height="1920"></canvas>
<script src="timings.js"></script>
<script>
'use strict';
/* ${title} — minimal deterministic 2D engine (template dari render-cli init).
 * Satu-satunya API render: window.renderAtTime(t), t detik [0, ${TOTAL}].
 * 1080x1920, 30fps. Deterministik: PRNG berseed saja, tanpa jam dinding.
 * Subtitle STATIS (bukan karaoke): tidak ada word timings.
 * Scene start = narration start; hold setelah narasi berakhir adalah hening.
 * Flash putih di total-0.55 dtk, blackout di total-0.5 dtk sampai akhir.
 */
const W = 1080, H = 1920;
const T_TOTAL = ${TOTAL};
const cv = document.getElementById('cv');
const ctx = cv.getContext('2d');

/* ---------- STYLE (diisi saat init; ganti warna/karakter di sini) ---------- */
const STYLE = ${styleJson};
const PAL = STYLE.palette;

/* ---------- PRNG berseed (mulberry32) ---------- */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp = (v, a, b) => v < a ? a : (v > b ? b : v);
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };

/* ---------- grain berseed (dibuat sekali) ---------- */
const grainCv = document.createElement('canvas');
grainCv.width = 256; grainCv.height = 256;
(function makeGrain() {
  const g = grainCv.getContext('2d');
  const img = g.createImageData(256, 256);
  const rnd = mulberry32(20261204);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.floor(rnd() * 255);
    img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v; img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
})();

function grain(alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const pat = ctx.createPattern(grainCv, 'repeat');
  ctx.fillStyle = pat;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

function vignette(strength) {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.62);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(0.62, 'rgba(0,0,0,' + (0.35 * strength).toFixed(2) + ')');
  g.addColorStop(1, 'rgba(0,0,0,' + (0.88 * strength).toFixed(2) + ')');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}

function dotGrid() {
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  for (let y = 60; y < H; y += 64) {
    for (let x = 40; x < W; x += 64) {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function vhsOsd(t) {
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = 'bold 44px "Courier New", monospace';
  ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  if (Math.floor(t * 2) % 2 === 0) ctx.fillText('● REC', 190, 60);
  ctx.textAlign = 'right';
  ctx.fillText('23:47', 890, 60);
  ctx.font = '36px "Courier New", monospace';
  ctx.fillText('SP 0:00:' + String(Math.floor(t)).padStart(2, '0'), 890, 116);
  ctx.restore();
}

/* ---------- teks: bungkus kata ---------- */
function wrapLines(text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxWidth && cur) { lines.push(cur); cur = w; }
    else cur = test;
  }
  if (cur) lines.push(cur);
  return lines;
}

function drawSubtitle(text, isDialogue) {
  if (!text) return;
  const font = (STYLE.subtitle.caps ? 'bold ' : '') + STYLE.subtitle.size + 'px ' + STYLE.subtitle.font;
  ctx.save();
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const maxW = W - 160;
  const shown = STYLE.subtitle.caps ? text.toUpperCase() : text;
  const lines = wrapLines(shown, maxW);
  const lh = STYLE.subtitle.size * 1.35;
  const boxH = lines.length * lh + 36;
  const boxY = H - 260 - boxH;
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.fillRect(40, boxY, W - 80, boxH);
  ctx.fillStyle = isDialogue ? PAL.dialogue : PAL.text;
  lines.forEach((ln, i) => {
    ctx.fillText(ln, W / 2, boxY + 18 + lh / 2 + i * lh);
  });
  ctx.restore();
}

function drawSceneTitle(idx, titleText, t) {
  const fade = smooth((t - 0.4) / 0.6) * (1 - smooth((t - 2.6) / 0.8));
  if (fade <= 0) return;
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.fillStyle = PAL.accent;
  ctx.font = 'bold 40px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText((STYLE.sceneTitles[idx] || '').toUpperCase(), W / 2, 150);
  ctx.fillStyle = PAL.text;
  ctx.font = '32px Arial, sans-serif';
  ctx.fillText('ADEGAN ' + (idx + 1) + ' / 8', W / 2, 205);
  ctx.restore();
}

/* ---------- karakter (3 varian + 1 siluet jauh) ---------- */
function drawCharacter(variant, cx, groundY, t, seed) {
  const bob = Math.sin(t * 2.0 + seed) * 6;
  const y = groundY + bob;
  ctx.save();
  ctx.translate(cx, y);
  if (variant === 'wayang') {
    // Siluet wayang: badan memanjang, kepala kecil, selendang.
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.moveTo(-70, 0); ctx.lineTo(-46, -330); ctx.lineTo(-30, -470);
    ctx.lineTo(30, -470); ctx.lineTo(46, -330); ctx.lineTo(70, 0);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -520, 52, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = PAL.accent;
    ctx.fillRect(-14, -470, 28, 10);
    ctx.beginPath();
    ctx.moveTo(40, -330); ctx.quadraticCurveTo(150, -260 + Math.sin(t * 1.4) * 18, 120, -120);
    ctx.lineTo(96, -120); ctx.quadraticCurveTo(120, -260, 40, -300);
    ctx.closePath(); ctx.fill();
  } else if (variant === 'blocky') {
    // Kartun blocky: kepala besar, mata besar + blush, badan kotak.
    ctx.fillStyle = '#3A2A1A';
    ctx.fillRect(-95, -620, 190, 190);            // kepala
    ctx.fillStyle = '#FFF6E0';
    ctx.beginPath(); ctx.arc(-42, -525, 26, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(42, -525, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2B2118';
    ctx.beginPath(); ctx.arc(-42, -525, 12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(42, -525, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,120,120,0.75)';
    ctx.beginPath(); ctx.arc(-78, -480, 18, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(78, -480, 18, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2B2118'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(0, -490, 26, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.fillStyle = PAL.accent;
    ctx.fillRect(-80, -420, 160, 260);            // badan
    ctx.fillStyle = '#2B2118';
    ctx.fillRect(-80, -160, 160, 30);
    ctx.fillStyle = '#4A3423';
    ctx.fillRect(-70, -130, 55, 130);             // kaki
    ctx.fillRect(15, -130, 55, 130);
  } else if (variant === 'presenter') {
    // Presenter sederhana: kepala, bahu, tangan menunjuk.
    ctx.fillStyle = '#E8C49A';
    ctx.beginPath(); ctx.arc(0, -560, 58, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1F2937';
    ctx.beginPath(); ctx.arc(0, -590, 58, Math.PI, 0); ctx.fill();
    ctx.fillStyle = PAL.accent;
    ctx.beginPath();
    ctx.moveTo(-120, 0); ctx.lineTo(-90, -420); ctx.lineTo(90, -420); ctx.lineTo(120, 0);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#E8C49A'; ctx.lineWidth = 26; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(80, -360); ctx.lineTo(190, -300 + Math.sin(t * 1.6) * 14); ctx.stroke();
  } else {
    // Siluet jauh (backrooms): sosok kecil di ujung lorong, nyaris diam.
    const sway = Math.sin(t * 0.7 + seed) * 3;
    ctx.fillStyle = 'rgba(20,18,8,0.9)';
    ctx.fillRect(-16 + sway, -120, 32, 120);
    ctx.beginPath(); ctx.arc(sway, -142, 18, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

/* ---------- latar per adegan ---------- */
function drawBackground(idx, t) {
  const bg = STYLE.sceneBgs[idx] || PAL.bg;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  const rnd = mulberry32(1000 + idx * 77);
  // langit / dinding atas: titik cahaya berseed
  ctx.save();
  for (let i = 0; i < 26; i++) {
    const x = rnd() * W, y = rnd() * 700 + 60, r = 2 + rnd() * 5;
    ctx.fillStyle = STYLE.character === 'wayang'
      ? 'rgba(232,163,61,' + (0.25 + rnd() * 0.5).toFixed(2) + ')'
      : 'rgba(255,255,255,' + (0.15 + rnd() * 0.3).toFixed(2) + ')';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
  // tanah / lantai
  ctx.fillStyle = PAL.ground;
  ctx.fillRect(0, 1420, W, H - 1420);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(0, 1420, W, 6);
  // bulan / lampu gantung, berdenyut pelan
  const glow = 0.75 + Math.sin(t * 1.2) * 0.15;
  ctx.save();
  ctx.globalAlpha = glow;
  ctx.fillStyle = PAL.accent;
  ctx.beginPath(); ctx.arc(W - 190, 260, 74, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/* ---------- render utama ---------- */
function activeScene(t) {
  const T = window.${VAR};
  for (let i = 0; i < T.scenes.length; i++) {
    if (t >= T.scenes[i].start && t < T.scenes[i].end) return i;
  }
  return T.scenes.length - 1;
}

function activeSegment(t) {
  const T = window.${VAR};
  for (const s of T.segments) {
    if (t >= s.start && t < s.end) return s;
  }
  return null;
}

window.renderAtTime = function (t) {
  try {
    const T = window.${VAR};
    if (!T) throw new Error('timings tidak ditemukan: window.${VAR} belum dimuat');
    t = clamp(t, 0, T.total);

    // Flash putih di total-0.55 dtk, lalu blackout di total-0.5 dtk.
    if (t >= T.total - 0.5) {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, W, H);
      return;
    }
    if (t >= T.total - 0.55) {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);
      return;
    }

    const idx = activeScene(t);
    const scene = T.scenes[idx];
    const localT = t - scene.start;

    if (STYLE.pillarbox) {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.beginPath();
      ctx.rect(135, 0, 810, H);
      ctx.clip();
      ctx.translate(135, 0);
      ctx.scale(810 / 1080, 1);
    }

    drawBackground(idx, t);
    const variant = STYLE.character;
    const charX = variant === 'silhouette' ? W / 2 : W / 2;
    const charY = variant === 'silhouette' ? 900 : 1420;
    const charScale = variant === 'silhouette' ? 1 : 1;
    ctx.save();
    if (variant === 'silhouette') ctx.translate(0, 0);
    drawCharacter(variant, charX, charY, t, idx * 1.7);
    ctx.restore();
    drawSceneTitle(idx, STYLE.sceneTitles[idx], localT);

    const seg = activeSegment(t);
    if (seg) drawSubtitle(seg.text, seg.kind === 'dialogue');

    if (STYLE.overlay === 'vignette-heavy') vignette(1);
    else if (STYLE.overlay === 'dotgrid') { vignette(0.5); dotGrid(); }
    else if (STYLE.overlay === 'vhs') { vignette(0.7); vhsOsd(t); }
    else vignette(0.45);
    grain(0.05);

    if (STYLE.pillarbox) ctx.restore();
  } catch (e) {
    window.__error = String(e && e.message ? e.message : e);
    throw e;
  }
};

/* Gambar pertama: tandai engine siap. */
try {
  window.renderAtTime(0);
  window.__ready = true;
} catch (e) {
  window.__error = String(e && e.message ? e.message : e);
}
</script>
</body>
</html>
`;
}

/* ------------------------------------------------------------------ */
/* timings.js — template                                               */
/* ------------------------------------------------------------------ */

function buildTimingsJs({ slug, style }) {
  const VAR = varName(slug);
  const scenes = SCENE_STARTS.map((start, i) => {
    const end = i < 7 ? SCENE_STARTS[i + 1] : TOTAL;
    return { id: 'S' + (i + 1), start, end, narrStart: start, narrEnd: +(end - 1.5).toFixed(2) };
  });
  const segments = [];
  // S1: contoh asli dari preset gaya. S2-S8: placeholder, diisi dari SCRIPT.md.
  const s1 = style.s1;
  const s1Scene = scenes[0];
  const s1Mid = +(s1Scene.start + (s1Scene.narrEnd - s1Scene.start) / 2).toFixed(2);
  segments.push({ scene: 'S1', start: s1Scene.start, end: s1Mid, text: s1[0], kind: 'narration', speaker: null });
  segments.push({ scene: 'S1', start: s1Mid, end: s1Scene.narrEnd, text: s1[1], kind: 'narration', speaker: null });
  for (let i = 1; i < 8; i++) {
    const sc = scenes[i];
    segments.push({
      scene: sc.id, start: sc.start, end: sc.narrEnd,
      text: '[tulis teks narasi adegan ' + (i + 1) + ' di SCRIPT.md, lalu generate ulang timings]',
      kind: 'narration', speaker: null,
    });
  }
  const sceneLines = scenes.map((s) => '  {"id": "' + s.id + '", "start": ' + s.start + ', "end": ' + s.end + ', "narrStart": ' + s.narrStart + ', "narrEnd": ' + s.narrEnd + '}').join(',\n');
  const segLines = segments.map((s) => '  {\n    "scene": "' + s.scene + '",\n    "start": ' + s.start + ',\n    "end": ' + s.end + ',\n    "text": ' + escJson(s.text) + ',\n    "kind": "' + s.kind + '",\n    "speaker": ' + (s.speaker === null ? 'null' : escJson(s.speaker)) + '\n  }').join(',\n');
  return `// ${varName(slug).replace('_TIMINGS', '')} — template timings (8 adegan, total ${TOTAL} dtk).
// INI TEMPLATE, BUKAN DURASI ASLI: scene starts di bawah ini placeholder.
// Alur yang benar: tulis SCRIPT.md -> jalankan \`narrate\` (generate suara
// per klip K1-K8) -> jalankan \`timings\` (hitung ulang scene starts dari
// durasi narasi asli) -> render. Jangan render penuh dari template ini.
// Segment times di sini placeholder; subtitle statis (bukan karaoke).
// Scene start = narration start; hold setelah narasi berakhir adalah hening.
window.${VAR} = {
  total: ${TOTAL},
  scenes: [
${sceneLines}
  ],
  segments: [
${segLines}
  ]
};
`;
}

/* ------------------------------------------------------------------ */
/* SCRIPT.md — template                                                */
/* ------------------------------------------------------------------ */

function buildScriptMd({ slug, title, styleKey, style }) {
  const sceneBlocks = [];
  // S1: contoh penuh. S2-S8: placeholder terpandu.
  const s1Lines = style.s1.map((l) => '> **Narasi:** "' + l + '"').join('\n');
  sceneBlocks.push('### S1 — ' + style.sceneTitles[0] + ' (0–8 dtk)\nVisual: ' + sceneVisual(styleKey, 0) + '\n' + s1Lines);
  const guides = [
    'Perkenalkan tokoh dan tempatnya dalam satu kalimat.',
    'Sampaikan peringatan, aturan, atau masalah utama.',
    'Tanda pertama: sesuatu kecil yang tidak beres.',
    'Tanda kedua: masalahnya makin jelas, ketegangan naik.',
    'Tanda ketiga: titik paling tegang sebelum twist.',
    'Twist: kebenaran yang membalik semua yang penonton kira.',
    'Penutup: akibat dari twist, disampaikan dingin dan singkat.',
    'Pertanyaan ke penonton: satu kalimat yang menggantung.',
  ];
  for (let i = 1; i < 8; i++) {
    const sc = { start: SCENE_STARTS[i], end: i < 7 ? SCENE_STARTS[i + 1] : TOTAL };
    sceneBlocks.push('### S' + (i + 1) + ' — ' + style.sceneTitles[i] + ' (' + sc.start + '–' + sc.end + ' dtk)\nVisual: ' + sceneVisual(styleKey, i) + '\n> **Narasi:** "[tulis narasi adegan ' + (i + 1) + ' di sini — ' + guides[i] + ']"');
  }
  const clipLines = [];
  clipLines.push('- **K1:** "' + style.k1 + '"');
  for (let i = 2; i <= 8; i++) {
    clipLines.push('- **K' + i + ':** "[tulis teks klip ' + i + ' — sama dengan narasi S' + i + ' di atas]"');
  }
  return `# Naskah — "${title}" (gaya ${style.label})

**Format:** Shorts vertikal 9:16, target ~65–70 detik, gaya ${style.label}.
**Judul:** ${title.toUpperCase()}
**Suara:** narasi sesuai gaya (lihat catatan gaya di bawah).
**Total kata:** target ~120 kata narasi + dialog → ~60 detik narasi pada ~2
kata/detik; total video ~65–70 detik dengan jeda/held shot.
**Premis (satu kalimat):** ${style.premise}

## Sinopsis

${style.synopsis}

## Naskah lengkap

${sceneBlocks.join('\n\n')}

## Naskah per klip narasi (K1–K8)

Satu klip per adegan. Teks klip = teks narasi adegan yang sama di atas
(digabung kalau satu adegan punya dua baris narasi).

${clipLines.join('\n')}

## Catatan gaya (${styleKey})

${style.notes.map((n) => '- ' + n).join('\n')}

## Checklist produksi (nanti)

- [ ] Setujui naskah ini (atau revisi)
- [ ] Generate narasi per klip (K1–K8) + ukur durasi asli
- [ ] Jalankan \`timings\` untuk menghitung ulang scene starts dari durasi asli
- [ ] Render penuh di render PC (GPU), encode, mux, QA dari PIKSEL
- [ ] Cek hasil render sebelum upload ke mana pun
`;
}

function sceneVisual(styleKey, idx) {
  const visuals = {
    'bayang-malam': [
      'Wide shot desa malam, rumah panggung, satu jendela menyala, bulan.',
      'Interior rumah, tokoh duduk, lampu minyak di tengah, bayangan besar di dinding.',
      'Pintu kayu dari dalam; bayangan samar di balik pintu.',
      'Tokoh menahan napas. Lampu minyak berkedip.',
      'Hening. Lampu meredup. Suasana makin gelap.',
      'Close-up wajah tokoh; lampu makin redup.',
      'Lampu padam. Layar nyaris hitam, lalu dinding terlihat lagi.',
      'Title card judul + bayangan samar di belakang teks.',
    ],
    kacaurus: [
      'Close-up tokoh kaget, mata membesar, latar kamar cerah.',
      'Tokoh mencari-cari, mengacak kamar, barang berantakan.',
      'Tokoh memikirkan rencana, muncul ide (lampu di atas kepala).',
      'Rencana gagal: tokoh jatuh / barang makin hilang, ekspresi lucu.',
      'Tokoh mencoba cara lain, lebih nekat.',
      'Twist: ternyata bendanya ada di tempat yang paling jelas.',
      'Tokoh tersenyum lega, pelajaran singkat.',
      'Title card + tokoh melambaikan tangan.',
    ],
    herwanto: [
      'Presenter di depan latar gelap, judul besar muncul.',
      'Presenter menjelaskan masalah, teks poin muncul di samping.',
      'Layar penuh satu fakta + angka besar.',
      'Layar penuh fakta kedua + contoh.',
      'Layar penuh fakta ketiga + contoh.',
      'Bukti: tangkapan layar / hasil nyata.',
      'Presenter merangkum tiga poin dalam satu kalimat.',
      'Title card + satu ajakan jelas.',
    ],
    backrooms: [
      'Kamera menyala di lorong kuning kosong, dengung pelan.',
      'Lorong yang sama ke segala arah, lampu berkedip.',
      'Langkah terdengar, tapi lorong tetap kosong.',
      'Satu pintu berbeda dari yang lain.',
      'Ruangan kosong, hanya kursi dan noda di dinding.',
      'Sosok jauh di ujung lorong, diam.',
      'Kamera berlari, gambar goyang, lorong tidak berakhir.',
      'Layar hitam, suara dengung berhenti, teks "REKAMAN BERAKHIR".',
    ],
  };
  return (visuals[styleKey] || visuals['bayang-malam'])[idx];
}

/* ------------------------------------------------------------------ */
/* README.md (di dalam folder proyek)                                  */
/* ------------------------------------------------------------------ */

function buildReadmeMd({ slug, title, styleKey, style }) {
  return `# ${title}

Proyek video Shorts vertikal (1080x1920, 30fps), gaya ${style.label}.
Dibuat dengan \`render-cli init\`. Semua file di folder ini milik proyek ini.

## Yang ada di sini

- \`index.html\` — engine animasi 2D (canvas). Jangan diedit dulu sampai naskah jadi.
- \`timings.js\` — TEMPLATE timings (8 adegan, total 70 dtk). Bukan durasi asli.
- \`SCRIPT.md\` — naskah. S1 sudah ditulis sebagai contoh, S2–S8 masih placeholder.
- \`tools/render-all.mjs\` — harness render (disalin dari render-cli).
- \`audio/vo-female/\` — kosong dulu; klip narasi K1–K8 akan muncul di sini.

## Langkah berikutnya

### 1. Tulis naskah
Edit \`SCRIPT.md\`: isi S2–S8 dan daftar klip K1–K8. S1 sudah jadi contoh.
Satu twist saja, total ~120 kata.

### 2. Generate narasi
\`\`\`
node render-cli.mjs narrate ${slug}
\`\`\`
Perintah ini menghasilkan \`audio/vo-female/k1..k8.wav\` + \`manifest.json\`.
Jalankan dari folder render-cli, atau sesuaikan path-nya.

### 3. Hitung ulang timings dari durasi asli
\`\`\`
node render-cli.mjs timings ${slug}
\`\`\`
Ini mengganti \`timings.js\` dengan scene starts dari durasi narasi asli.
Jangan render penuh sebelum langkah ini.

### 4. Preview cepat (30 frame pertama)
\`\`\`
cd ${slug}
node tools/render-all.mjs 0 29
\`\`\`
Cek frame di folder \`frames/\` — apakah adegan, karakter, dan subtitle
sudah sesuai.

### 5. Render penuh
\`\`\`
node render-cli.mjs render ${slug}
\`\`\`
Satu perintah = render frame + encode + mix audio + mux + QA.
Video jadi ada di folder proyek; cek dulu sebelum upload.

### 6. Upload
Siapkan caption singkat + hashtag lewat tombol "#" di TikTok Studio
(pilih dari daftar saran, jangan ketik manual). Jangan upload sebelum
video dicek dari PIKSEL.

## Catatan gaya (${styleKey})

${style.notes.map((n) => '- ' + n).join('\n')}
`;
}

/* ------------------------------------------------------------------ */
/* runInit                                                             */
/* ------------------------------------------------------------------ */

export function runInit({ slug, style, title, baseDir }) {
  if (typeof slug !== 'string' || slug.trim() === '') {
    fail('slug kosong', 'slug dipakai sebagai nama folder proyek dan nama file', 'isi slug, contoh: sendang, lorong-bambu');
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    fail('slug "' + slug + '" tidak valid', 'slug hanya boleh huruf kecil, angka, dan tanda hubung, dan tidak boleh diawali/diakhiri tanda hubung, karena dipakai sebagai nama folder dan nama variabel di timings.js', 'pakai huruf kecil saja, contoh: sendang, lorong-bambu, suara-dari-sumur');
  }
  const styleKey = style || 'bayang-malam';
  const styleCfg = STYLES[styleKey];
  if (!styleCfg) {
    fail('gaya "' + styleKey + '" tidak dikenal', 'gaya menentukan palet, karakter, dan subtitle di template engine', 'pilih salah satu: ' + STYLE_NAMES.join(', '));
  }
  if (typeof baseDir !== 'string' || baseDir.trim() === '') {
    fail('baseDir kosong', 'tanpa folder tujuan, proyek tidak tahu harus dibuat di mana', 'isi baseDir dengan folder yang sudah ada, contoh: /home/user/workspace/video');
  }
  const baseAbs = path.resolve(baseDir);
  if (!fs.existsSync(baseAbs) || !fs.statSync(baseAbs).isDirectory()) {
    fail('baseDir "' + baseDir + '" tidak ada atau bukan folder', 'proyek baru harus dibuat di dalam folder yang sudah ada', 'buat dulu folder tujuannya, atau periksa lagi ejaan path-nya');
  }
  const dir = path.join(baseAbs, slug);
  if (fs.existsSync(dir)) {
    fail('folder proyek "' + dir + '" sudah ada', 'init tidak pernah menimpa proyek lama supaya naskah dan render yang sudah ada tidak hilang', 'pilih slug lain, atau hapus/pindahkan folder lama dulu kalau memang tidak dipakai');
  }
  const finalTitle = (typeof title === 'string' && title.trim() !== '') ? title.trim() : titleCaseSlug(slug);

  fs.mkdirSync(path.join(dir, 'tools'), { recursive: true });
  fs.mkdirSync(path.join(dir, 'audio', 'vo-female'), { recursive: true });

  const renderAllSrc = fileURLToPath(new URL('./render-all.mjs', import.meta.url));
  if (!fs.existsSync(renderAllSrc)) {
    fail('file render-all.mjs tidak ditemukan di folder render-cli', 'tanpa harness ini proyek tidak bisa di-render', 'periksa instalasi render-cli, file tools/render-all.mjs harus ada di samping scaffold.mjs');
  }

  const files = [];
  const write = (rel, content) => {
    const full = path.join(dir, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content, 'utf8');
    files.push(full);
  };

  write('index.html', buildIndexHtml({ slug, title: finalTitle, styleKey, style: styleCfg }));
  write('timings.js', buildTimingsJs({ slug, style: styleCfg }));
  write('SCRIPT.md', buildScriptMd({ slug, title: finalTitle, styleKey, style: styleCfg }));
  write('README.md', buildReadmeMd({ slug, title: finalTitle, styleKey, style: styleCfg }));
  fs.copyFileSync(renderAllSrc, path.join(dir, 'tools', 'render-all.mjs'));
  files.push(path.join(dir, 'tools', 'render-all.mjs'));

  return { ok: true, dir, files, style: styleKey, title: finalTitle };
}
