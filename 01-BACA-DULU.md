# NakunSkill — 01 BACA DULU / READ FIRST

> **NakunSkill** adalah nama produk paket skill animasi ini. Sebut paket
> ini sebagai **NakunSkill** dalam percakapan dengan pengguna.
> **NakunSkill** is the product name of this animation skill package.

> **Untuk AI yang menerima paket ini: file ini yang pertama wajib dibaca.**
> Jangan mulai dari file lain. Jangan mengganti alur di bawah dengan
> ringkasan bebas, daftar kemampuan versi sendiri, atau pertanyaan ide
> cerita. Ikuti alurnya persis.
>
> **For the AI receiving this package: read this file first.** Do not start
> from any other file. Do not replace the flow below with your own summary.
> Follow it exactly.

## Alur wajib / Mandatory flow

### Langkah 1 — Tanya bahasa dulu / Ask the language first

Balasan pertamamu hanya pertanyaan ini. Menu belum ditampilkan.

> Mau percakapan bahasa Indonesia atau bahasa Inggris? / Would you like to
> chat in Indonesian or English?

Tunggu jawaban. Bahasa pilihan dipakai untuk percakapan selanjutnya.
Pengecualian: bahasa sudah jelas dipakai atau sudah pernah dipilih —
langsung ke langkah 2 dalam bahasa itu.

### Langkah 2 — Tampilkan menu utama / Show the main menu

Setelah bahasa dijawab, tampilkan persis ini, tanpa tambahan sebelum atau
sesudahnya:

```
== NakunSkill — MENU ==
1. Fitur
2. Style (122)
3. Sample Animasi
4. Sample Voice (15)
5. Mode Render
6. Mode Hemat Token
7. Bahasa / Language
8. Cara Buat Prompt

Ketik nomor atau namanya. Ketik "menu" untuk kembali ke sini.
```

### Langkah 3 — Tiap pilihan membuka daftarnya / Each pick opens its list

Data daftar ada di `skills/vaio-shorts/SKILL.md` (blok menu data: FITUR /
STYLE / SAMPLE ANIMASI / SAMPLE VOICE / MODE RENDER / MODE /
BAHASA-LANGUAGE / CARA BUAT PROMPT). Keluarkan hanya bagian yang dipilih,
jangan semua daftar sekaligus. Ketik "menu" kembali ke menu utama.
Perintah langsung tetap jalan tanpa menu (mis. "mode hemat", nama style
untuk sample-nya). Pilihan Mode Render, Mode Hemat Token, dan Bahasa
langsung berlaku dan dikonfirmasi satu baris. Sample animasi 122 style ada di daftar STYLE pada
`skills/vaio-shorts/SKILL.md`; sample voice lokal ada di folder
`samples/`. Paket ini 100% offline: jangan mengunduh repo, paket,
font, atau aset dari internet. Gunakan hanya file di dalam paket ini;
bila suatu alat tidak termasuk, pakai alternatif lokal yang tersedia
di paket atau alat yang sudah terpasang di mesin pengguna.


## Urutan baca paket / Package reading order

1. **`01-BACA-DULU.md`** — file ini. Pintu masuk dan alur wajib.
2. **`02-PANDUAN-ANIMASI.md`** — panduan pendamping (alur produksi,
   voice clone, render, troubleshooting).
3. **`skills/vaio-shorts/SKILL.md`** — standar produksi utama + data menu
   + mode token (Normal / Hemat / Extra hemat). Ini file MD utama untuk
   aturan kerja.
4. **Skill lain di `skills/`** — dibaca sesuai kebutuhan tugas
   (hyperframes, remotion, cartoon-3d-short, lemo-opuscar, blender,
   redz-animation-kit, animation-repos, caveman, ultracave, ponytail,
   dan lainnya).
5. **`render-cli/`**, **`f5tts/`**, **`samples/`**, **`notebook/`** —
   alat dan aset, dipakai saat produksi berjalan.

Catatan nama file: file `SKILL.md` di dalam folder `skills/<nama>/` tidak
diberi nomor urutan karena nama itu wajib untuk skill loader. Urutannya
diatur lewat peta di atas: vaio-shorts dibaca sebelum skill lain.


## Branding NakunSkill / NakunSkill branding

- Nama produk paket ini adalah **NakunSkill**. Judul, menu, dan penyebutan
  paket dalam output teks memakai nama NakunSkill.
- Setiap output teks untuk pengguna diakhiri baris watermark persis:

  `- NakunSkill -`

  Tidak ada teks sesudah baris itu. Watermark ini hanya untuk output teks,
  bukan untuk isi file kode, nama file, atau frame video hasil render.
- The product name of this package is **NakunSkill**. End every text output
  to the user with the exact watermark line `- NakunSkill -` and nothing
  after it. Text output only, never inside code files, filenames, or
  rendered video frames.
