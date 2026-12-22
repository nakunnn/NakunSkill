---
name: animation-repos
description: Offline catalog of 14 animation libraries (AffectUI, Remotion Skills, Motion, Lottie Web, Anime.js, Motion Canvas, Manim, Two.js, Konva, TweenJS, Lume, gifenc, Shifty, Ola) with use case, when to pick each, offline availability in this package, license, and fit for vertical 1080x1920 video, Remotion, Three.js, 2D canvas, and pc2 rendering. Use when choosing an animation library, asking "pakai library animasi apa", planning motion graphics, canvas 2D animation, Lottie, GIF export, or math/explainer animation.
---

# Animation library catalog (offline)

Empat belas library animasi, lisensinya sudah dicek 2026-12-19. Ini katalog
teks-saja dan 100% offline: tidak ada tautan unduhan dan tidak ada perintah
install dari internet. Yang sudah termasuk di paket ini dipakai dari folder
lokalnya; yang tidak termasuk hanya boleh dipakai bila sudah terpasang di
mesin pengguna, selain itu pilih alternatif lokal di paket ini.

## Aturan memilih untuk workflow pemilik

- Video vertikal 1080x1920 frame-exact: utamakan yang deterministik per
  frame (Remotion, Motion Canvas, Manim, canvas manual dengan seek(t)).
  Library berbasis rAF/waktu nyata (anime.js, Motion, TweenJS, Shifty, Ola)
  hanya aman kalau di-seek manual per frame, bukan dibiarkan jalan sendiri.
- Sudah ada di rumah: Remotion + skill remotion-best-practices, Three.js,
  GSAP, canvas 2D manual. Library baru harus memberi kemampuan yang belum ada,
  bukan mengganti yang sudah jalan.
- Render final tetap di pc2, sumber daya maksimal. Library berat (Manim,
  Motion Canvas) jangan dipasang di VM.

## Tabel ringkas

| Library | Kegunaan | Status offline | Lisensi | Relevansi |
|---|---|---|---|---|
| Remotion Skills | Agent Skills resmi Remotion | Termasuk: `skills/remotion/` | tidak ada file LICENSE eksplisit* | Tinggi |
| Motion Canvas | Animasi 2D code-driven + editor | Tidak termasuk; hanya bila sudah terpasang lokal | MIT | Tinggi |
| Konva | Canvas 2D scene graph interaktif | Tidak termasuk; hanya bila sudah terpasang lokal | MIT | Tinggi |
| Anime.js | Engine animasi JS (DOM/SVG/canvas) | Tidak termasuk; hanya bila sudah terpasang lokal | MIT | Sedang |
| Lottie Web | Putar animasi After Effects (JSON) | Tidak termasuk; hanya bila sudah terpasang lokal | MIT | Sedang |
| Motion | Animasi React/JS (eks Framer Motion) | Tidak termasuk; hanya bila sudah terpasang lokal | MIT | Sedang |
| Manim | Animasi matematika Python | Tidak termasuk; hanya bila sudah terpasang lokal | MIT | Sedang |
| Two.js | Drawing 2D SVG/canvas/WebGL | Tidak termasuk; hanya bila sudah terpasang lokal | MIT | Sedang |
| gifenc | Encode GIF cepat di JS | Tidak termasuk; hanya bila sudah terpasang lokal | MIT | Rendah-sedang |
| Lume | 3D HTML GPU (WebGL) | Tidak termasuk; hanya bila sudah terpasang lokal | MIT | Rendah |
| TweenJS | Tweening klasik | Tidak termasuk; hanya bila sudah terpasang lokal | MIT | Rendah |
| Shifty | Tweening engine kecil cepat | Tidak termasuk; hanya bila sudah terpasang lokal | MIT | Rendah |
| Ola | Interpolasi angka halus | Tidak termasuk; hanya bila sudah terpasang lokal | MIT | Rendah |
| AffectUI | Komponen React UI untuk AI agent | Tidak termasuk; hanya bila sudah terpasang lokal | MIT | Rendah (bukan video) |

\* Remotion Skills: paket aslinya hanya README, package.json (private, tanpa
field license), scripts, skills. Tidak ada LICENSE eksplisit saat dicek
2026-12-19. Remotion sendiri punya lisensi komersialnya sendiri; skill
remotion-best-practices yang sudah terpasang di sini mencakup isinya.

## Per library

### Remotion Skills
Agent Skills resmi Remotion: best practices, create, markup, studio, render,
maps, elements, captions, saas, interactivity, docs, license. Pilih saat
membangun/mengubah proyek Remotion. Relevansi tinggi, tapi tumpang tindih
dengan skill remotion-best-practices yang sudah ada; ambil yang belum ada
saja (maps, elements, captions) kalau perlu, jangan menambah stack baru.

### Motion Canvas
"Visualize Your Ideas With Code": animasi 2D ditulis TypeScript seperti
naskah generator, ada editor visual dengan timeline, preview, dan ekspor
frame. Deterministik, cocok untuk explainer vertikal 1080x1920 gaya
Kenapa/Bagaimana. Ini alternatif paling serius selain Remotion untuk video
2D code-driven. Render di pc2 bila sudah terpasang lokal.

### Konva
Framework canvas HTML5: scene graph, event, drag-drop, transform, animasi,
ekspor gambar. Pilih saat butuh editor/diagram interaktif atau karakter 2D
berlapis yang gampang dianimasikan per node. Untuk render video, gambar
ulang per frame dari waktu t (stage.toDataURL / canvas capture), jangan
andalkan animasi rAF-nya. Relevan untuk engine 2D dan alat bantu visual.

### Anime.js
Anime.js, engine animasi JS ringan untuk DOM, SVG, canvas, objek JS;
timeline, stagger, easing kaya. Pilih untuk motion UI/kinetic type di HTML.
Untuk video: pakai `seek()` manual per frame agar frame-exact. Pakai salinan lokal bila sudah terpasang.

### Lottie Web
Memutar animasi After Effects yang diekspor jadi JSON (Bodymovin) di web.
Pilih kalau ada aset Lottie siap pakai (ikon animasi, stiker, loading).
Di Remotion ada @remotion/lottie. Bukan alat membuat animasi dari nol.

### Motion
Motion (dulu Framer Motion): animasi React dan JS vanilla, spring, gesture,
layout animation. Pilih untuk UI web/React yang hidup, bukan render video
frame-exact.

### Manim
Framework Python animasi matematika ala 3Blue1Brown: rumus, grafik, geometri
yang bermorfing. Pilih untuk explainer sains/matematika. Berat (Python +
ffmpeg + LaTeX), pasang hanya di pc2, render lambat dibanding canvas.
Bila Manim sudah terpasang lokal, render dengan `manim render -qm scene.py Scene`.

### Two.js
API menggambar 2D renderer-agnostic: SVG, canvas, WebGL dari kode yang sama.
Pilih untuk ilustrasi vektor generatif. Tumpang tindih dengan Konva; Konva
lebih kuat untuk interaktivitas, Two.js lebih enak untuk bentuk vektor.

### gifenc
Encoder GIF cepat murni JS. Pilih hanya kalau deliverable memang GIF
(preview loop, stiker). Video utama tetap MP4 lewat ffmpeg.

### Lume
3D HTML GPU-powered: elemen `<lume-box>` dan kawan-kawan di atas WebGL.
Menarik untuk 3D deklaratif di web, tapi workflow 3D pemilik sudah
Three.js/Blender; jangan tambah stack tanpa alasan.

### TweenJS
Tweening klasik era Flash/CreateJS, sederhana dan tua. GSAP/anime.js sudah
menutup kebutuhan ini.

### Shifty
Tweening engine TypeScript kecil dan cepat, easing formula. Berguna sebagai
mesin interpolasi mungil di engine sendiri, tapi GSAP/anime.js sudah ada.

### Ola
Interpolasi angka halus satu fungsi: nilai mengejar target dengan easing.
Enak untuk angka yang bergerak mulus (counter, meter) di UI. Terlalu kecil
untuk jadi fondasi video.

### AffectUI
Komponen React untuk UI AI agent: agent tree, tool call, trace, handoff,
approval; satu file per komponen. Ini UI
dashboard, bukan animasi video. Relevan hanya kalau membangun tampilan
kantor AI / progress swarm. MIT.

## Rekomendasi urutan coba

1. **Motion Canvas** untuk explainer 2D vertikal berikutnya, bandingkan
   hasil dan kecepatan render di pc2 melawan engine canvas yang ada.
2. **Konva** kalau butuh editor/diagram interaktif atau karakter 2D
   ber-node.
3. **Remotion Skills** bagian yang belum dimiliki (maps/captions/
   elements) saat proyek Remotion membutuhkannya.
4. Sisanya katalog cadangan; jangan dipakai sebelum ada kebutuhan nyata dan sudah terpasang lokal.

---
Provenance: katalog dibuat 2026-12-19; lisensi tiap library dicek saat itu.
Teks-saja dan offline, tidak ada kode luar yang dijalankan atau paket yang
diunduh.
