# NakunSkill — Panduan Membuat Animasi & Video Shorts dengan Kode

> **NakunSkill** adalah nama produk paket skill animasi ini. Panduan ini
> adalah dokumentasi pendamping NakunSkill: alur produksi, voice clone,
> render, dan troubleshooting. Setiap output teks untuk pengguna diakhiri
> baris watermark `- NakunSkill -` (output teks saja, bukan isi file kode,
> nama file, atau frame video).

> **Untuk siapa panduan ini:** untuk siapa pun yang mau membuat video vertikal
> (Shorts/TikTok, 1080×1920, 30 fps, ~60–70 detik) yang di-render sepenuhnya
> dengan kode — tanpa aplikasi editing, tanpa kamera, tanpa studio rekaman.
> Semua yang ada di sini sudah dipraktikkan dan terbukti jalan: naskah,
> voice-over hasil clone suara, engine animasi, render di PC, sampai upload.
>
> **Yang TIDAK ada di file ini:** file suara sampel dan file notebook.
> Keduanya ada di dalam ZIP yang sama dengan file ini (lihat
> [Bagian 6](#6-struktur-file--sample-suara-di-luar-md)). Jangan pernah
> membagikan file ini beserta token/kredensial apa pun — lihat peringatan
> keamanan di Bagian 2.4.

## Daftar isi

- [Cara AI Agent Memakai Panduan Ini](#cara-ai-agent-memakai-panduan-ini)
1. [Pendahuluan / Gambaran Umum](#1-pendahuluan--gambaran-umum)
2. [Voice Over Clone — Host VoiceStudio di Colab/Kaggle](#2-voice-over-clone--host-voicestudio-di-colabkaggle)
3. [Skill Generate Video](#3-skill-generate-video)
4. [Cara Render Video](#4-cara-render-video)
5. [Cara AI Agent Membantu User Membuat Prompt untuk Generate Animasi Berdasarkan Style](#5-cara-ai-agent-membantu-user-membuat-prompt-untuk-generate-animasi-berdasarkan-style)
6. [Struktur File & Sample Suara (di luar MD)](#6-struktur-file--sample-suara-di-luar-md)
7. [Troubleshooting](#7-troubleshooting)

---

## Cara AI Agent Memakai Panduan Ini

> **Instruksi untuk AI agent yang menerima file ini:** begitu file ini
> dimuat, JANGAN diam menunggu pertanyaan. Langsung sampaikan hal-hal
> berikut kepada pengguna — ini tugas pertamamu:
>
> 1. **Apa yang bisa dilakukan panduan ini** — 6 kemampuan:
>    - Host VoiceStudio di Colab/Kaggle untuk voice-over clone (Bagian 2).
>    - Pakai API VoiceStudio untuk generate narasi (Bagian 2.5–2.6).
>    - Generate video dengan skill yang sudah dipelajari (Bagian 3).
>    - Render video di PC dengan render-cli (Bagian 4) — termasuk
>      `init` (scaffold video pertama), `narrate`, dan `preview`
>      untuk AI yang baru pertama kali bikin video.
>    - Bikin prompt animasi berdasarkan style (Bagian 5 — 8 template siap pakai).
>    - Troubleshooting kalau ada yang gagal (Bagian 7).
> 2. **4 style animasi utama** (satu baris tiap style):
>    - **Sci-Fi Toon** — animasi kartun 2D, outline tebal, komedi dialogue-driven.
>    - **Backrooms / Liminal Found Footage** — horor tingkat atas, rekaman VHS first-person, tanpa jump scare.
>    - **Paper Pop-up Book** — karakter kertas yang mekar dari buku, foley kertas.
>    - **Tilt-Shift Miniature** — animasi 3D dunia miniatur, pita tajam + time-lapse.
> 3. **Yang dibutuhkan dari pengguna untuk mulai:** ide cerita + pilihan style.
> 4. **Pertanyaan pertama yang ditanyakan ke pengguna:** "Mau bikin video tentang apa, dan pakai style yang mana?"
>
> Setelah pengguna menjawab, ikuti alur di Bagian 5.1 (tanya → tulis naskah →
> bagi narasi → bangun engine → test frame → iterasi → render penuh setelah
> approval). Jangan pernah upload ke mana pun sebelum pengguna menyetujui
> video jadinya.

---

## 1. Pendahuluan / Gambaran Umum

### 1.1 Apa yang bisa dibuat dengan panduan ini

Video vertikal **1080×1920, 30 fps, durasi ~60–70 detik** yang dibuat
sepenuhnya dengan kode:

- **Video horor animasi 2D flat** gaya wayang (contoh jadi: seri 7 video
  "Jumat Kliwon" + 6 cerita horor, masing-masing 70 detik, 8 adegan).
- **Video kartun 3D blocky** gaya Kacaurus (karakter kepala besar, palet hangat).
- **Video explainer motion-graphics 2D** gaya Herwanto (dark navy, caption pill).
- **Video dengan gaya Lemo-Opuscar** — 8 style yang dipelajari di panduan ini,
  dari kartun sci-fi sampai horor found-footage dan dunia miniatur 3D.
- **Video affiliate/penjelas** dengan narasi, mock-up aplikasi, dan stepper langkah.

Semuanya memakai prinsip yang sama: **engine deterministik yang di-render
frame-per-frame**, bukan video AI generatif. Artinya setiap frame bisa
di-render ulang dan hasilnya identik — tidak ada kejutan acak.

### 1.2 Pipeline keseluruhan (dari ide sampai upload)

```
Ide / cerita
  → Naskah (8 adegan, ~120 kata)
  → Narasi (voice-over clone, 8 klip, satu per adegan)
  → Engine animasi (HTML + Canvas/Three.js, deterministik)
  → Test frame (satu frame per adegan, dicek dari PIKSEL)
  → Perbaiki engine dari koreksi
  → Render penuh (2100 frame @30 fps untuk 70 detik)
  → Encode video-only di PC render
  → Download ke mesin utama
  → Mix + mux audio (narasi di waktu adegan yang benar)
  → QA (decode, durasi, audio, subtitle, flash/blackout)
  → Tunjukkan ke user → approval
  → Upload ke TikTok
```

**Aturan emas pipeline:** jangan pernah loncat dari test frame langsung ke
render penuh tanpa approval, dan jangan pernah upload ke mana pun sebelum
user menyetujui video jadinya.

### 1.3 Yang dibutuhkan

| Kebutuhan | Keterangan |
|---|---|
| **PC render** | PC Windows dengan GPU (di panduan ini dipakai Intel Iris Xe — GPU kelas laptop pun cukup). PC ini yang menjalankan browser untuk render frame. |
| **Tailscale** | Untuk menghubungkan mesin utama dengan PC render dalam satu jaringan privat (tailnet) — lihat Bagian 4.0. Aplikasinya di-install dari tailscale.com (tidak bisa disertakan di ZIP ini); yang disertakan di paket adalah skrip penghubung `proxy_connect.py` di `connectors/custom.blender/bin/` dan panduan setup-nya. |
| **Akun Google** | Untuk Google Colab (GPU T4 gratis) atau Kaggle (GPU T4 x2). Dipakai untuk meng-host VoiceStudio. |
| **Akun Cloudflare** | Untuk Cloudflare Tunnel — supaya backend VoiceStudio bisa diakses lewat URL publik. Gratis untuk pemakaian ini. |
| **Node.js + Playwright** | Di mesin utama (Linux/VM) dan di PC render. Untuk menjalankan harness render. |
| **ffmpeg** | Di mesin utama dan di PC render. Untuk encode, mux, dan QA. |
| **Browser Chromium/Brave** | Di PC render, sebagai mesin render (Playwright memakai Brave/Chrome). |
| **Koneksi internet** | PC render butuh internet yang cukup cepat untuk download file engine dan upload hasil. |

### 1.4 Konsep kunci yang dipakai di seluruh panduan

- **Engine deterministik:** satu file HTML dengan fungsi
  `window.renderAtTime(t)` yang menggambar frame pada detik `t` secara
  murni dari `t` — tanpa `Math.random()` tanpa seed, tanpa `Date.now()`,
  tanpa state yang menumpuk antar frame. Kontraknya: `__ready` = true saat
  engine siap, `__error` = null kalau tidak ada error.
- **Narasi tidak pernah dipercepat.** Kalau naskah tidak muat di adegannya,
  pendekkan naskahnya — jangan percepat suaranya.
- **Verifikasi dari piksel, bukan dari data teks.** Angka dan timing yang
  benar tidak menjamin tampilan benar. Selalu lihat gambar frame yang
  di-render.
- **Satu adegan / satu twist** untuk video horor 70 detik. Cerita panjang
  (mis. 280 detik) tidak bisa dipadatkan 1:1 — buat satu adegan dengan satu
  twist yang kuat.

---

## 2. Voice Over Clone — Host VoiceStudio di Colab/Kaggle

Bagian ini menjelaskan cara meng-host **VoiceStudio** — aplikasi text-to-speech
+ voice cloning (model `k2-fsa/OmniVoice`) — supaya bisa dipakai untuk
menghasilkan narasi dengan suara yang di-clone dari sampel suara.

### 2.1 Notebook-nya: `Voice-Notebook.ipynb` (sudah disertakan di paket ini)

**Apa itu:** satu file notebook Jupyter (`.ipynb`) yang berisi seluruh
aplikasi VoiceStudio. Saat dijalankan, notebook ini menginstal aplikasi,
menjalankan backend FastAPI di `127.0.0.1:3900`, lalu membuka akses publik
ke backend itu lewat Cloudflare Tunnel.

**Struktur notebook (41 cell: 18 markdown + 23 code):**

| Cell | Isi |
|---|---|
| Cell install (awal) | Menginstal dependensi VoiceStudio + model OmniVoice. Cell ini paling lama; tunggu sampai selesai sebelum lanjut. |
| **Cell 5 — Launch the backend** | Menjalankan backend FastAPI. Cell ini menunggu `/health` merespons maksimal **300 detik**; kalau gagal, cell berhenti dengan `SystemExit` dan menampilkan 40 baris terakhir log backend. Cell 5 aman dijalankan ulang. |
| **Cell 5b — Tunnel (Kaggle)** | Membuka tunnel publik (Cloudflare) untuk backend. **Pakai cell ini kalau host-nya Kaggle.** |
| **Cell 6 — Open the app (Colab)** | Membuka aplikasi lewat proxy Colab. **Cell ini khusus Colab** — berisi kode `google.colab`, jadi JANGAN dipakai di Kaggle. |
| **Cell 7 — Cloudflare tunnel token** | Berisi **token Cloudflare Tunnel** (lihat Bagian 2.4). Token ini yang menghubungkan URL publik ke backend lokal. Di file yang disertakan di paket ini, cell ini berisi placeholder `[TOKEN-ANDA-DI-SINI]` — ganti dengan token milikmu sendiri sebelum menjalankan notebook. |

**Di mana mendapatkan notebook ini:** file ini **sudah disertakan** di
dalam paket ini, di `notebook/Voice-Notebook.ipynb` (lihat Bagian 6.3).
File itu adalah salinan yang sudah dibersihkan: token Cloudflare di
cell 7 diganti placeholder `[TOKEN-ANDA-DI-SINI]` dan output cell lama
dibersihkan — tidak ada token aktif di dalamnya. Jangan download notebook
sejenis dari sumber acak tanpa memeriksa isinya — cell tunnel di dalamnya
memegang token yang sensitif.

**Cara memakai notebook ini:**
1. Upload file `notebook/Voice-Notebook.ipynb` ke **Google Colab**
   (File > Upload notebook) atau **Kaggle** (New Notebook > File > Import Notebook).
2. Isi **token Cloudflare milikmu sendiri** di **cell 7** — ganti
   placeholder `[TOKEN-ANDA-DI-SINI]` dengan token tunnel yang kamu buat
   di dashboard Cloudflare (cara membuatnya: Bagian 2.4). ⚠️ **Jangan
   pernah memakai token orang lain.**
3. Isi **HF token** di **cell 4** kalau cell itu memintanya (untuk
   mengakses model `k2-fsa/OmniVoice`).
4. Jalankan cell secara berurutan dari atas (lihat Bagian 2.2 untuk Colab,
   Bagian 2.3 untuk Kaggle).

**Peringatan keamanan (penting):** token Cloudflare di cell 7 adalah
kunci akses ke tunnel kamu. Token lama yang pernah ada di notebook ini
**harus sudah di-rotate/revoke di dashboard Cloudflare** sebelum ZIP ini
dibagikan — dan kamu wajib memakai token milikmu sendiri, bukan token
yang tertulis di file contoh mana pun. Kalau kamu yang membagikan ZIP ini
ke orang lain, pastikan cell 7 hanya berisi placeholder
`[TOKEN-ANDA-DI-SINI]` dan tidak ada token aktif di output cell mana pun.

### 2.2 Setup di Google Colab

1. Buka Google Colab dan upload file
   `Voice-Notebook.ipynb` (File → Upload notebook).
2. **Set runtime ke GPU dulu:** Runtime → Change runtime type → Hardware
   accelerator → **T4 GPU**. Tanpa GPU, backend akan jalan sangat lambat
   atau gagal.
3. Jalankan cell secara berurutan dari atas: cell install dulu, tunggu
   sampai selesai, lalu **cell 5 (Launch the backend)**.
4. Tunggu sampai muncul tulisan **"Backend is up"**. Jangan mengandalkan
   perkiraan waktu — cell 5 menunggu `/health` sampai 300 detik.
5. Setelah backend up, buka aksesnya lewat **cell 6** (proxy Colab — tidak
   perlu tunnel) atau **cell 5b** (URL publik lewat Cloudflare Tunnel).
6. Catat URL publiknya (bentuknya seperti `https://<domain-anda>`). URL
   inilah yang dipakai sebagai base URL API di Bagian 2.5.

**Catatan penting — Colab bisa mati sendiri:** runtime Colab bisa
**idle-disconnect setelah ~90 menit tidak dipakai**. Kalau suatu hari API
tiba-tiba mengembalikan HTTP 530/1033, kemungkinan besar runtime-nya sudah
putus — buka lagi notebook-nya dan jalankan ulang cell backend sampai
"Backend is up". Ini kejadian nyata: tunnel mati ~90 menit setelah
pemakaian terakhir dan harus di-restart manual.

### 2.3 Setup di Kaggle

1. Buka Kaggle → buat notebook baru (atau buka
   notebook "voice" yang sudah ada) → File → Import Notebook, pilih file
   `Voice-Notebook.ipynb`.
2. Pastikan notebook memakai **GPU** (pengaturan accelerator di panel kanan).
   Entri sesi akan tampil seperti "Interactive Session with GPU T4 x2".
   Perhatikan: Kaggle memakai sistem antrean (queue) — nomor antrean bisa
   muncul sebelum sesi dimulai; tunggu sampai statusnya "Running" / "Session
   is starting…" berubah menjadi sesi aktif.
3. Jalankan **cell install** dulu, tunggu sampai selesai.
4. Jalankan **cell 5 (Launch the backend)**. Kalau cell 5 terus berputar
   tanpa "Backend is up", kemungkinan besar cell install belum selesai —
   jalankan ulang cell install, lalu cell 5 lagi.
5. Untuk akses publik, pakai **cell 5b (tunnel)**. **JANGAN pakai cell 6**
   di Kaggle — cell 6 memakai kode `google.colab` yang hanya ada di Colab
   dan akan error di Kaggle.
6. Catat URL publik tunnel-nya sebagai base URL API.

### 2.4 Token Cloudflare Tunnel — cara membuatnya (PROSES SAJA)

> ⚠️ **PERINGATAN KEAMANAN — BACA DULU.**
> Token tunnel adalah kredensial. **Jangan pernah membagikan nilai token
> ke siapa pun, jangan menempelkannya di screenshot, chat publik, atau
> file yang dibagikan.** Token yang bocor memungkinkan orang lain
> mengarahkan trafik ke server kamu. Sebelum notebook dibagikan ke publik
> atau dipindahkan ke hosting lain, **revoke/rotate token lama di dashboard
> Cloudflare dan hapus dari notebook**. Di file ini, token hanya ditulis
> sebagai placeholder — tidak ada nilai token asli di mana pun dalam
> panduan ini.

**Cara membuat token (langkah-langkah di dashboard Cloudflare):**

1. Login ke Cloudflare Dashboard dengan
   akun Cloudflare kamu.
2. Buka menu **Zero Trust** (di sidebar kiri).
3. Buka **Networks → Tunnels**.
4. Klik **Create a tunnel** (atau "Create Tunnel").
5. Pilih tipe **Cloudflared** (bukan yang lain), beri nama tunnel-nya
   (mis. `voicestudio`), lalu klik Create.
6. Di halaman berikutnya, Cloudflare menampilkan **perintah install
   `cloudflared` yang berisi token** — bentuknya kurang lebih:
   `cloudflared tunnel run --token [TOKEN-ANDA-DI-SINI]`.
   **Salin nilai token itu** (bagian setelah `--token`).
7. Tempel token tersebut ke dalam **cell 7 notebook** (cell tunnel),
   pada tempat yang disediakan untuk tunnel token.
8. (Opsional, supaya URL-nya cantik) Di dashboard tunnel yang sama, atur
   **Public Hostname**: subdomain + domain kamu (mis.
   `ai.<domain-anda>`) → Service: `http://localhost:3900`. Setelah itu
   backend bisa diakses lewat `<domain-anda>`.

**Apa fungsi token ini:** token membuktikan ke Cloudflare bahwa proses
`cloudflared` yang berjalan di mesin kamu berhak menerima trafik untuk
tunnel itu. Cloudflare lalu meneruskan request dari URL publik ke backend
lokal di `127.0.0.1:3900`. Tanpa token, URL publik tidak terhubung ke
apa pun.

### 2.5 API VoiceStudio (untuk AI agent dan pemakaian manual)

**Base URL:** URL publik tunnel kamu, misalnya `https://<URL-TUNNEL-ANDA>`
(pada setup asli memakai domain kustom Cloudflare — ganti dengan domain
tunnel kamu sendiri di semua contoh di bawah).

#### GET /health — cek backend hidup

```bash
curl -s --max-time 15 https://<URL-TUNNEL-ANDA>/health
```

Respons sehat:

```json
{"status":"ok","device":"cuda (Tesla T4)","engine":"omnivoice","version":"0.5.9-beta.12"}
```

Selalu cek `/health` dulu sebelum batch generate. Pastikan
`"status": "ok"` dan `"device"` mengandung `cuda`. Kalau backend baru
saja start, request `/generate` pertama bisa lambat (cold load model,
~60–90 detik) — itu normal.

> **Tips (hasil pengalaman):** jangan mengandalkan `sleep` dengan durasi
> tetap setelah start backend. Poll `/health` dalam loop sampai merespons
> (maksimal ~90 detik) baru lanjut generate.

#### GET /profiles — daftar voice profile tersimpan

```bash
curl -s --max-time 15 https://<URL-TUNNEL-ANDA>/profiles
```

#### POST /generate — generate suara (endpoint utama)

- **Method:** `POST`
- **URL:** `https://<URL-TUNNEL-ANDA>/generate`
- **Content-Type:** `multipart/form-data` (wajib kalau meng-upload
  `ref_audio`) atau `application/x-www-form-urlencoded` (kalau memakai
  `profile_id` atau suara default).
- **Auth (opsional):** header `Authorization: Bearer <OMNIVOICE_API_KEY>`
  — hanya kalau server mengaktifkan `OMNIVOICE_API_KEY`.

**Parameter:**

| Parameter | Tipe | Default | Keterangan |
|---|---|---|---|
| `text` | string (wajib) | — | Teks yang disintesis. Pakai tanda baca yang benar (`,`, `.`, `!`, `?`) supaya jeda dan intonasi natural. |
| `language` | string | auto | Kode bahasa. **Selalu set `"id"` untuk Bahasa Indonesia.** |
| `ref_audio` | file | — | Audio referensi (3–15 detik, satu pembicara, bersih, `.wav`/`.mp3`) untuk zero-shot voice cloning. |
| `ref_text` | string | — | Transkrip PERSIS dari `ref_audio`. Sangat dianjurkan kalau transkripnya diketahui (lebih akurat + lebih cepat karena melewati auto-transcribe). **Kalau transkrip TIDAK diketahui, kosongkan saja** — backend akan auto-transcribe. Jangan pernah mengarang transkrip. |
| `profile_id` | string | — | ID voice profile tersimpan (alternatif supaya tidak upload `ref_audio` tiap request). |
| `speed` | float | 1.0 | Kecepatan bicara. Pakai **0.90–0.95** supaya artikulasi lebih jelas. |
| `num_step` | int | default engine | Langkah inferensi. Pakai **32–40** untuk artikulasi lebih bersih/tajam. |
| `guidance_scale` | float | 2.0 | Seberapa kuat mengikuti teks dan suara referensi. Pakai **2.5** untuk artikulasi lebih kuat. |
| `effect_preset` | string | `"broadcast"` | Preset post-processing. |
| `seed` | int | random | Seed tetap untuk output yang bisa direproduksi. |

**Respons:** status `200 OK`, body berupa byte WAV mentah
(`Content-Type: audio/wav`), dengan header berguna:
`X-Audio-Duration`, `X-Gen-Time`, `X-Seed`, `X-Audio-Id`.

**Contoh curl (dengan ref_audio + ref_text diketahui):**

```bash
curl -sS -X POST "https://<URL-TUNNEL-ANDA>/generate" \
  -F "text=Selamat pagi teman-teman! Hari ini cuaca cerah sekali." \
  -F "language=id" \
  -F "speed=0.95" \
  -F "num_step=32" \
  -F "guidance_scale=2.5" \
  -F "effect_preset=broadcast" \
  -F "ref_audio=@samples/narator-horor-perempuan.mp3" \
  -F "ref_text=[TRANSKRIP PERSIS dari file referensi — isi dengan transkrip yang benar, atau HAPUS baris ini supaya auto-transcribe]" \
  -o output.wav
```

**Contoh Python (`requests`):**

```python
import requests

URL = "https://<URL-TUNNEL-ANDA>/generate"

with open("samples/narator-horor-perempuan.mp3", "rb") as ref:
    resp = requests.post(
        URL,
        data={
            "text": "Selamat pagi teman-teman! Hari ini cuaca cerah sekali.",
            "language": "id",
            "speed": "0.95",
            "num_step": "32",
            "guidance_scale": "2.5",
            "effect_preset": "broadcast",
            # "ref_text": "…",  # isi HANYA kalau transkripnya benar-benar diketahui
        },
        files={"ref_audio": ("narator-horror-perempuan.mp3", ref, "audio/mpeg")},
        timeout=300,
    )

resp.raise_for_status()
print("Durasi audio:", resp.headers.get("X-Audio-Duration"))
print("Waktu generate:", resp.headers.get("X-Gen-Time"))
with open("output.wav", "wb") as f:
    f.write(resp.content)
```

**Fakta durasi generate (terukur, bukan perkiraan):**

- Klip pertama lambat (**cold load ~60 detik di server, wall-clock bisa
  ~2 menit** lewat Cloudflare — selisihnya kemungkinan auto-transcribe
  referensi + network + cold load).
- Setelah backend hangat, tiap klip hanya **5–11 detik** (lebih cepat
  dari real-time). Pola yang terukur: klip 1 lambat, klip 2 masih
  pemanasan, klip 3 ke atas cepat.
- **Generate secara sekuensial dalam satu sesi hangat** — jangan
  paralel. Backend menangani satu generate dalam satu waktu; request
  paralel akan gagal atau saling memperlambat.
- Total narasi untuk video 70 detik biasanya **~50–57 detik** — sisanya
  adalah held shot / jeda hening yang disengaja. **Jangan pernah
  mempercepat narasi** untuk mengisi durasi.

#### Voice Profile tersimpan (opsional, supaya tidak upload referensi terus)

1. List profile: `GET https://<URL-TUNNEL-ANDA>/profiles`
2. Buat profile sekali: `POST https://<URL-TUNNEL-ANDA>/profiles`
3. Generate berikutnya memakai `profile_id` sebagai ganti
   `ref_audio` + `ref_text`.

#### Alternatif narasi: ElevenLabs (bukan clone lokal)

Kalau tidak mau meng-host VoiceStudio, narasi bisa di-generate lewat
**ElevenLabs** (layanan TTS berbayar/gratis):

- Suara yang dipakai di proyek ini: **"Briand Roy — Warm Indonesian
  Narrator"**, model `eleven_v4`.
- Free tier: 10.000 kredit/bulan, **non-komersial + wajib atribusi
  `elevenlabs.io`**. Kalau channel dimonetisasi, audio free-plan butuh
  paket Starter.
- **Dilarang membuat banyak akun gratis** (melanggar aturan ElevenLabs,
  bisa kena flag/disable) — satu akun sudah cukup untuk naskah ~120 kata.
- ElevenLabs memberikan **word timings asli** per klip — berguna untuk
  subtitle kata-per-kata (lihat Bagian 3.4).

### 2.6 Cara AI agent memakai API VoiceStudio

Ini alur yang diikuti AI agent saat membuat narasi untuk satu video:

1. **Cek `/health` dulu** — pastikan `"status": "ok"` dan device `cuda`.
   Kalau tidak merespons, beri tahu user untuk restart backend
   (Colab/Kaggle), jangan generate membabi buta.
2. **Bagi naskah menjadi klip** — satu klip per adegan (K1–K8 untuk
   video 8 adegan). Teks tiap klip diambil persis dari naskah.
3. **Generate sekuensial** — K1, lalu K2, dst., dalam satu sesi hangat.
   Parameter tetap: `language="id"`, `speed=0.95`, `num_step=32`,
   `guidance_scale=2.5`, `effect_preset="broadcast"`. Referensi suara
   yang sama untuk semua klip satu video.
4. **Verifikasi tiap klip** sebelum lanjut:
   - Durasi `ffprobe` cocok dengan header `X-Audio-Duration`.
   - Audio adalah suara asli, bukan hening: mean sekitar **−14 sampai
     −19 dB**, max sekitar **−1,8 sampai −2,1 dB**.
   - Kalau klip hening atau durasinya tidak cocok, generate ulang klip
     itu sekali; kalau gagal dua kali, laporkan dan lanjut ke klip
     berikutnya (jangan macet di satu klip).
5. **Simpan** sebagai `k1.wav` … `k8.wav` + `manifest.json` (berisi teks
   klip, durasi, waktu generate, seed, dan volume tiap klip).
6. **Bangun audio mix** dengan menaruh tiap klip di waktu mulai adegannya
   (scene start), dan membiarkan jeda antar adegan **hening** (lihat
   Bagian 4.4). Total mix harus persis sama dengan durasi video
   (70,0 detik untuk video 70 detik).

### 2.7 Sample suara (folder `samples/` — sudah disertakan di paket ini)

- File referensi suara **tidak ada di dalam file MD ini** — file itu ada
  di folder `samples/` di dalam ZIP yang sama (lihat Bagian 6.2).
  Paket ini sudah berisi **15 file sample + `samples/README.md`**.
- **Isi folder:** 7 suara perempuan, 7 suara laki-laki, 1 suara netral
  (sudah termasuk versi potong 14 detik untuk narator horor perempuan,
  lihat bawah). Tabel lengkap dengan durasi masing-masing ada di
  `samples/README.md`.
- **Syarat file referensi:** durasi **3–15 detik**, satu pembicara,
  bersih (tanpa musik latar / suara lain), format `.wav` atau `.mp3`.
  Kalau file aslinya lebih dari 15 detik, potong jadi ≤ 15 detik
  (mis. 0–14 detik) dan simpan versi potongannya sebagai file referensi.
- ⚠️ **Contoh nyata di paket ini:** file `sample-narator-horror-female.mp3`
  (narator horor perempuan) berdurasi **17,48 detik — melebihi batas
  15 detik**. Yang dipakai sebagai referensi adalah versi potongnya,
  `sample-narator-horror-female-ref14s.mp3` (**14,00 detik persis**).
  Jangan pakai file 17,48 detik sebagai `ref_audio` — backend menolak
  referensi di atas 15 detik.
- **Transkrip (`ref_text`):** kalau transkrip audio referensi diketahui,
  tulis persis dan pakai sebagai `ref_text`. Kalau **tidak diketahui,
  kosongkan `ref_text`** supaya backend auto-transcribe. **Jangan pernah
  mengarang transkrip** — transkrip yang salah merusak hasil clone.
- Beri nama file yang jelas, mis. `narator-horor-perempuan.mp3`,
  `narator-pria.mp3`, dan catat di `samples/README.md` (di dalam folder
  samples): durasi, karakter suara, dan transkripnya kalau diketahui.

---

## 3. Skill Generate Video

Bagian ini merangkum semua aturan produksi video yang dipelajari dan
direvisi selama pembuatan video-video sebelumnya. Aturan-aturan ini lahir dari
kesalahan nyata yang sudah terjadi — ikuti semuanya sebelum mengirim video
apa pun.

### 3.1 Engine: cara video dibuat

- **Satu file HTML deterministik** sebagai engine. Fungsi utama:
  `window.renderAtTime(t)` — menggambar frame pada detik `t` (0 sampai
  durasi total). Kontrak: `__ready` = true saat siap, `__error` = null
  kalau tidak ada error.
- **Format:** vertikal 9:16, **1080×1920, 30 fps**. Durasi target video
  horor/Shorts: **~65–70 detik** (1950–2100 frame).
- **Tanpa keacakan tak-berseed:** tidak ada `Math.random()` tanpa seed,
  tidak ada `Date.now()`, tidak ada state yang menumpuk antar frame.
  Setiap frame harus bisa di-render ulang dan hasilnya identik.
- **Font:** **Playfair Display** (serif) untuk video horor; **Montserrat**
  untuk video explainer/affiliate. Font disertakan di folder `assets/fonts/`.
- **Subtitle statis per baris** (bukan karaoke kata-per-kata), kecuali
  video explainer Herwanto yang memakai caption kata-per-kata di dalam pill
  (lihat Bagian 3.5). VoiceStudio tidak memberikan word timings — jadi
  subtitle horor memakai baris statis yang waktunya dibagi proporsional
  dengan panjang karakter.

### 3.2 10 aturan wajib (dari skill `vaio-shorts`)

Aturan ini lahir dari revisi video bridge-short v1 — 10 masalah yang
ditemukan dari screenshot. **Setiap video baru WAJIB lolos semua aturan
ini sebelum dikirim.** Kalau satu aturan tidak bisa dipenuhi, katakan
dengan jujur apa yang kurang — jangan kirim video yang melanggar aturan
diam-diam.

1. **SEMUA 3D (untuk video 3D) — tidak ada tempelan 2D di atas render 3D.**
   Semua karakter, properti, dan efek utama adalah mesh Three.js dengan
   depth testing & oklusi yang benar. DILARANG: karakter 2D (canvas overlay
   / sprite) yang digambar di atas layer WebGL — karakter 2D selalu terlihat
   "nempel" dan tembus menara/kabel. Yang boleh tetap 2D: subtitle kinetik,
   HUD, speed lines, dan screen FX (letterbox, flash, transisi) — itu memang
   elemen layar, bukan objek dunia. (Untuk video 2D flat gaya Bayang Malam,
   aturan ini tidak berlaku — seluruh videonya memang 2D flat.)
2. **GROUNDING — kaki selalu menapak.** Pivot karakter di telapak kaki.
   Posisi Y karakter = fungsi permukaan tempat dia berdiri — BUKAN angka
   tetap, BUKAN proyeksi layar. Karakter ikut osilasi/puntir permukaan di
   bawahnya. Tidak boleh ada celah antara sepatu dan permukaan, tidak boleh
   ada kaki tenggelam ke dalam dek/tanah.
3. **PENEMPATAN MASUK AKAL — tidak ada karakter di langit.** Tidak ada
   karakter yang framenya hanya langit kosong. Close-up WAJIB menunjukkan
   permukaan tempat karakter berdiri di dalam frame, walau sedikit. Jangan
   pernah pakai close-up screen-space (karakter digambar di koordinat
   layar). Close-up = kamera yang didekatkan ke karakter yang berdiri di
   dunia.
4. **MANUSIA DETAIL — bukan stick figure.** Karakter prosedural minimal
   punya: sepatu, kaki 2 segmen, torso dengan detail (sabuk, kancing,
   epaulet, dasi), lengan 2 segmen + tangan, kepala (kulit + mata + mulut
   yang bisa diskalakan untuk teriak), helm/topi sesuai peran. Gerakan
   harus terbaca sebagai manusia berjalan, bukan meluncur.
5. **SHADER & LIGHTING — dunia terasa hidup.** Shadows AKTIF (PCFSoft),
   directional light castShadow dengan shadow camera mencakup seluruh set.
   Tone mapping ACESFilmic, exposure ~1.05, outputColorSpace SRGB.
   Material `MeshStandardMaterial` dengan roughness/metalness yang masuk
   akal per bahan. Langit = sky dome gradien (bukan warna datar).
6. **BACKGROUND CERAH (untuk video 3D).** Langit biru muda cerah, fog tipis
   & terang, tambah awan low-poly yang bergerak pelan. Scene TENSION boleh
   lebih moody tapi HARUS tetap terbaca — jangan gelap berlumpur.
7. **SUARA NATURAL — bukan robot.** Urutan pilihan narasi: (1) ElevenLabs
   TTS dengan voice Indonesia yang natural; (2) TTS neural lain yang
   terbukti natural; (3) voice clone VoiceStudio (lihat Bagian 2);
   (4) Piper HANYA sebagai fallback terakhir. Jangan pernah memakai voice
   news-reader yang monoton untuk narasi cerita.
8. **ARTIKULASI — narasi tidak boleh terburu-buru.** Naskah per scene
   HARUS muat di jendelanya pada kecepatan natural. Aturan keras: kalau
   tidak muat, **PERPENDEK NASKAHNYA — jangan pernah mempercepat suara.**
   Beri jeda antar kalimat dan penekanan pada kata kunci. Ukur durasi tiap
   kata dari sintesis nyata (bukan estimasi) untuk subtitle.
9. **SFX KAYA — setiap aksi punya suara.** Minimal per video: langkah kaki
   sinkron dengan gerakan, sorak/ambience, derit kayu, gemuruh, impact,
   whoosh transisi, drone bed, angin. SFX disintesis prosedural atau dari
   pustaka sampel — yang penting sinkron dengan visual di timeline yang
   sama. Mix: VO paling depan, SFX di bawah VO, peak total < 1.0
   (target ~0.9).
10. **VISUAL EFFECT KAYA.** Minimal: debu di kaki, cincin hentakan,
    guncangan kamera saat tegang, speed lines saat panik, HUD saat
    menjelaskan, flash + blackout penutup, transisi (whip-tilt,
    dip-to-white). Semua VFX deterministik (fungsi murni dari `t`, PRNG
    berseed) supaya frame bisa di-render ulang identik. **Penutup wajib:
    flash di total−0,55 detik, lalu blackout di total−0,5 detik sampai
    akhir.**

### 3.3 Aturan karakter: full-body, kamera yang memotong

Aturan ini lahir dari sebuah koreksi: "masih tercrop. bikin fullbody aja,
tinggal dicrop pada scene yg hanya menampilkan setengah badan. buat
karakter jadi lebih detail."

- **Gambar karakter FULL-BODY** (kepala sampai kaki, lengkap) — selalu.
  Jangan pernah menggambar karakter hanya sampai torso/bust.
- **Untuk adegan close-up setengah badan, yang memotong adalah KAMERA —
  bukan gambar karakternya.** Torso karakter harus berlanjut sampai
  **melewati tepi bawah frame** (bukan berakhir di tengah frame dengan
  ruang kosong di bawahnya). Badan yang berakhir di tengah frame akan
  terbaca sebagai "badan kepotong", bukan sebagai shot kamera.
- **Buat karakter lebih detail** — tapi detail masuk ke **pakaian &
  siluet**, bukan ke wajah realistis: motif kebaya/sarong, lipatan baju,
  kerah, kancing, selempang, selendang, aksesoris (tongkat, tusuk konde,
  jambul). Wajah tetap minimal (mata titik/garis, alis, mulut) sesuai
  gaya wayang.
- **Contoh yang terbukti:** Mbah (kebaya gelap, selendang coklat, tongkat,
  sanggul putih, keriput, selempang emas, motif wajikan di sarung, jari
  kaki), Ibu (kebaya krem, kerah, bordir titik, selempang emas, tusuk
  konde emas, selendang, lipatan, motif wajikan), Bagas (kemeja navy,
  kerah + 3 kancing, jambul, pose memeluk lutut).

### 3.4 Aturan subtitle (paling sering menimbulkan cacat)

- **Kata aktif yang membesar HARUS dihitung lebarnya dengan skalanya saat
  layout.** Cacat nyata yang pernah terjadi: kata aktif membesar 1,12×
  tapi layout maju sebesar lebar kata tanpa skala — akibatnya spasi di
  sekitar kata aktif ketelan ("KALIANSEPERTIBEBEK", "BARISYANG RAPI!",
  "PUNMELENGKUNG DAN"). Selalu hitung lebar kata aktif **dengan**
  skalanya.
- **Verifikasi subtitle dari PIKSEL render, bukan dari data teks.**
  Angka/timing yang benar tidak menjamin spasi tampil benar. Selalu baca
  gambar frame hasil render dan periksa ejaan + spasinya.
- **Aturan umum subtitle (berlaku semua style):** tahan minimal
  `max(1,8 detik, durasi bicara + 0,6 detik)`.
- **Mix audio:** master −14 LUFS. Hening adalah alat — hampir semua style
  memakai hening sebagai punchline atau momen terkuat, bukan sekadar jeda.

### 3.5 Gaya-gaya yang sudah dipelajari (pakai salah satu per video)

#### A. Bayang Malam — horor 2D flat wayang (dipakai seri 7 video horor)

- **Sumber:** kreator TikTok @bayang.malam5, "Rawa Rontek" (280 detik).
- **Visual:** animasi 2D flat gaya wayang/storybook (BUKAN 3D). Palet
  **nyaris hitam total** (#000000/#202020 dominan, 70%+ frame gelap) +
  aksen amber lampu minyak/bulan. Vignette berat. Karakter memanjang,
  wajah minimal, sering profil samping. **Siluet hitam tanpa wajah** untuk
  figur menakutkan. Setting desa Jawa (rumah panggung, dinding anyaman
  bambu, lampu minyak, hutan, kuburan, bulan). Motif berulang (mis. peti
  gantung) sebagai anchor cerita.
- **Pacing SANGAT lambat** — kebalikan dari Herwanto. Stillness dan
  keheningan adalah alat horornya; **tanpa jump scare**. Klimaks adalah
  **dialog dingin** ("Kenapa kamu tidak menyambut Ayah?"), bukan teriakan.
- **Teks:** judul seri persisten di atas (serif caps, tracking lebar);
  subtitle narasi **serif putih tanpa pill**, tengah, sepertiga bawah,
  maksimal 2 baris; dialog **emas** dengan chip kecil nama pembicara
  (dialog vs narasi dibedakan lewat WARNA). Watermark kecil abu-abu di
  pojok bawah.
- **Prinsip horor yang dipakai:** kegelapan sebagai kanvas; siluet tanpa
  wajah > monster detail; sosok jahat digambar jauh lebih besar dari
  korban (dread lewat skala); motif berulang; wide shot kosong sebagai
  adegan horor (kekosongan = ketakutan).
- **Adaptasi untuk Shorts 60–70 detik:** cerita 280 detik tidak bisa
  ditiru 1:1 — padatkan ke **1 adegan / 1 twist** per video.

#### B. Kacaurus — kartun 3D blocky (standar karakter & kamera)

- **Sumber:** kreator @kacaurus, Seri 28 "Kartu Ujian Hilang".
- **Karakter:** blocky kepala besar (kepala kubus membulat ~40% tinggi
  badan), badan kotak pendek, lengan/tungkai tebal membulat, sepatu besar.
  Mata hitam bulat besar + highlight putih, alis tipis, pipi merona
  (blush pink), mulut garis kecil/terbuka, tetes keringat untuk gugup.
  Tanpa hidung.
- **Kostum detail & bermakna:** seragam + name tag + badge, batik motif
  prosedural, helm/topi/aksesoris sesuai peran.
- **Kamera dekat:** medium shot & close-up dominan, eye-level, karakter
  mengisi frame; wide shot hanya seperlunya.
- **Palet hangat & jenuh** (krem/coklat/hijau sekolah Indonesia); shading
  toon lembut.
- **Subtitle:** font condensed tebal ALL CAPS, putih outline hitam untuk
  narasi, ORANYE untuk dialog, plus chip kecil nama pembicara.

#### C. Herwanto — explainer motion-graphics 2D (video affiliate/penjelas)

- **Sumber:** kreator TikTok @herwanto_herman.
- **Visual:** explainer 2D full code-rendered (BUKAN talking head, BUKAN
  screen recording). Interface asli hanya tampil sebagai mock-up flat:
  jendela chat, dialog install, panel suara, kartu file.
- **Palet:** latar biru navy gelap (#0A1628–#0E2A4A), pola dot/grid biru
  muda samar, aksen cyan, putih (judul), hijau #22C55E (checkmark),
  kuning (bintang/peringatan). Kartu navy sedikit lebih terang, border
  biru tipis, rounded ~16px.
- **Teks:** judul besar putih bold sans-serif + eyebrow "LANGKAH n"
  all-caps tracking lebar; caption narasi **kata-per-kata** bold putih di
  atas pill gelap semi-transparan, kata aktif di-highlight, ganti tiap
  ~1–2 detik sinkron dengan voiceover.
- **Elemen persisten:** top bar (nama kreator + judul seri) dan bottom
  stepper "LANGKAH" — 5 pill bernomor + badge "n/5" yang maju mengikuti
  langkah.
- **Pacing:** narasi cepat dan kontinu (~3–4 kata/detik), tanpa jeda antar
  kalimat, grafis berubah secepat caption. Hard jump cut antar langkah,
  tanpa dissolve/wipe.

#### D. Lemo-Opuscar — 8 style (4 utama dipelajari mendalam)

> Catatan: slug URL tidak selalu sama dengan nama style-nya:
> `precise-mechanism` = Color-Coded Mechanism, `hardcore-info` =
> Line-Art Cutaway, `backrooms` = Liminal Found Footage. Pakai slug untuk
> path folder, nama tampilan saat bicara dengan user.

**★ No. 4 — Sci-Fi Sitcom Toon (animasi kartun)**
Kartun TV 2D gaya adult-animation sci-fi sitcom. Outline tebal ~7 px yang
**"boiling"** (bergerak-gerak tiap frame, amplitudo ~1,7 px, siklus 3
gambar @12 fps) — frame diam pun terasa hidup. Fill flat + bayangan
hard-edged. Mata putih besar + pupil kecil. Karakter gerak 12 fps
(on twos), kamera 24 fps (on ones). **Satu palet (3–5 warna) per dunia**,
berbeda maksimal dalam hue DAN value supaya penonton membaca "kita pindah"
hanya dari warna. Komedi **dialogue-driven** (obrolan improvisasi,
interupsi, jeda canggung) + **reaction close-up setelah tiap gambar
absurd**; hening = punchline. Mesin cerita: tujuan kecil yang remeh
dikejar dengan cara sci-fi yang absurd. Cocok untuk: Shorts kartun
komedi, video duo (deadpan vs panik), serial "dunia paralel".

**★ No. 6 — Liminal Found Footage / Backrooms (horor tingkat atas)**
Rekaman camcorder VHS 1990-an **first-person, 4:3 pillarbox**, ruang
kosong fluorescent tak berujung. **Tanpa monster, tanpa jump scare, tanpa
score** — takut datang dari kekosongan + pengulangan + **aturan birokrasi
yang makin lama makin salah**. Satu hue sakit dominan + **tepat satu warna
jenuh** (sinyal) yang boleh bloom. OSD (REC/baterai/jam) adalah plot;
tape tear adalah satu-satunya cut; **hening digital total ≥ 1 detik
(caption `[SILENCE]`) adalah alat terkuat**. Kehadiran hanya siluet jauh
yang "salah" 15–40% (kepala kecil, leher panjang, bahu sempit). Beda besar
dengan Bayang Malam: POV first-person vs adegan di-stage, dan aturan
di dinding sebagai mesin cerita. Cocok untuk: serial horor level
berikutnya ("Peraturan Shift Malam"), video "aturan" yang makin aneh.

**★ No. 7 — Paper Pop-up Book (Paper Popup)**
Dua dunia dalam satu frame: **meja nyata** (HDRI, lensa makro, DOF buatan
tangan) + **buku yang halamannya mekar** — karakter kertas datar (border
putih tebal, tepi karton abu-abu, tinta coklat gelap) yang pop-up **dari
belakang ke depan**, satu keluarga hue per spread, pergantian halaman =
pergantian adegan. Berbalik = flip `scale.x` (jangan pernah `rotation.y`);
bayangan harus siluet potongan (alpha-mapped), bukan persegi; **foley
kertas (swish/thump/snap) adalah ciri khas**. Cocok untuk: serial cerita
buku, video affiliate produk (produk nyata di meja + dunia kertas yang
menjelaskan cara pakai), video horor ringan (buku yang halamannya
berbalik sendiri).

**★ No. 8 — Tilt-Shift Miniature (animasi 3D)**
Dunia fotoreal dari ketinggian **45–55°** dengan **pita tajam tipis +
blur atas/bawah**, warna jenuh cerah (bayangan biru bersih), **time-lapse
stutter** (dunia update ~8 Hz, kamera halus tiap frame). Gerakan khas:
**speed drop ×40 → ×1** pada satu detail, pita sebagai penunjuk, reveal
skala. Orang = kapsul warna kecil; aktor close-up 20–30% lebih besar.
Jam time-lapse (`×24`/`×1`) sebagai HUD. Cocok untuk: video 3D "dunia
mini", montase time-lapse ("sehari di desa" lalu speed drop ke real time
pada satu momen), video penjelas sistem (tempat sebagai "mesin").

**No. 1 — Silhouette Rhythm (ringkasan).** Siluet hitam murni vs matahari
terbenam (emas → magenta → violet); pose mendarat pada beat, freeze pada
beat kunci (hanya langit yang terus bergerak); satu kata per beat untuk
judul. Cocok: Shorts musikal, opening/ending.

**No. 2 — Color-Coded Mechanism (ringkasan).** Mekanisme 3D diwarnai per
sistem (kuning = energi, hijau-abu = transmisi, violet-abu = kontrol,
1 aksen merah-oranye); section + explode + dye; rasio/laju benar dari
model. Cocok: penjelas cara kerja, teardown produk.

**No. 3 — Line-Art Cutaway (ringkasan).** Objek 3D ditelusur live jadi
garis tinta di kertas hangat, 3 tier lebar garis, satu aksen #FF4D1A =
satu jalur (sinyal/arus/aliran); transisi lewat bentuk (dive ke material
→ buka lingkaran). Cocok: penjelas teknis padat, bedah gadget.

**No. 5 — Microgame Frenzy (ringkasan).** Satu kata perintah + 2,5–4 detik
+ satu aksi; tiap game medium seni berbeda; 5 hal berakselerasi bersama
(tempo, panjang game, dwell, command hold, frame rate); nyawa sebagai UI.
Cocok: quiz/game cepat, tutorial multi-langkah.

**Aturan umum Lemo-Opuscar (berlaku semua style):** subtitle tahan
≥ max(1,8 dtk, bicara + 0,6 dtk); master −14 LUFS; hening adalah alat;
transisi milik mediumnya (tanpa dissolve generik); tiap style punya SATU
elemen yang tidak boleh dipakai di tempat lain. Semua demo dibuat dengan
kode (three.js/Canvas2D/shader, render frame-by-frame) — sejalan dengan
pipeline di panduan ini.

### 3.6 Format naskah (contoh jadi: "Jumat Kliwon")

- **8 adegan, ~120 kata, target ~65–70 detik, 1 adegan / 1 twist.**
- Struktur: S1 hook → S2 peringatan/pengenalan → S3–S5 eskalasi
  (pengulangan 3×) → S6 twist (dialog dingin) → S7 penutup dingin →
  S8 pertanyaan ke penonton.
- Tiap adegan berisi: visual yang digambar, teks narasi, dan dialog
  (dengan nama pembicara + warna emas).
- Contoh twist: "Kalau kamu di sini... lalu siapa yang di luar?"
  (Ibu, dialog emas). Contoh penutup: "Kalau jadi kamu... pintu itu kau
  buka, atau tidak?"
- Satu twist saja per video. Ending menggantung (cliffhanger) supaya bisa
  lanjut episode berikut.
- Narasi dibagi menjadi klip K1–K8 (satu per adegan) untuk generate
  voice-over — lihat Bagian 2.6 dan contoh pembagian di
  `notebook/` / `NARASI-*.md` bila ada.

---

## 4. Cara Render Video

Cara standar render adalah **render-cli** (folder `render-cli/` di paket
ini, detail di `render-cli/README.md`) — satu command menjalankan langkah
5–9 dari pipeline di bawah, semuanya di PC render: deteksi spek → render
frame paralel → encode → mix → mux → QA. Bagian 4.1–4.5 menjelaskan apa
yang terjadi di dalam pipeline itu, supaya agent paham dan bisa
memperbaiki kalau ada langkah yang gagal.

### 4.0 Menghubungkan PC render (Tailscale)

Render jalan di PC Windows (PC render), sementara mesin utama (Linux/VM)
yang mengendalikannya sering berada di tempat berbeda. **Tailscale**
menghubungkan keduanya dalam satu jaringan privat (tailnet) — sesudah itu
PC render bisa dihubungi lewat IP Tailscale-nya (misalnya `100.x.x.x`)
seolah-olah satu jaringan lokal, dari mana pun.

**Yang penting dipahami dulu:** Tailscale adalah aplikasi + akun, bukan file.
Aplikasinya TIDAK bisa disertakan di ZIP ini — harus di-install dari
tailscale.com. Yang disertakan di paket
adalah skrip penghubung dan panduan setup-nya.

**Langkah setup (sekali saja):**

1. **Install Tailscale di PC render** (Windows) dari tailscale.com/download,
   lalu login dengan akun yang sama.
2. **Install Tailscale di mesin utama** (Linux/VM) dengan cara yang sama,
   login dengan akun yang sama — sekarang keduanya ada di tailnet yang sama.
3. **Catat IP Tailscale PC render** — buka aplikasi Tailscale di PC render,
   IP-nya tampil di samping nama perangkat (format `100.x.x.x`). IP inilah
   yang dipakai untuk SSH, ganti `<IP-TAILSCALE-PC-ANDA>` di
   `connectors/custom.blender/` dengan IP ini.
4. **Aktifkan SSH di PC render** (Windows: Settings > Optional features >
   OpenSSH Server, lalu jalankan service `sshd`). Pastikan login SSH
   dengan key, bukan password.
5. **Uji koneksi** dari mesin utama:
   `ssh <user>@<IP-TAILSCALE-PC-ANDA>` — kalau bisa masuk, jaringannya beres.

**Skrip penghubung (`proxy_connect.py`):** kalau mesin utama berada di
belakang proxy HTTP (misalnya VM yang tidak langsung tersambung ke tailnet),
SSH tidak bisa langsung mencapai IP Tailscale. File
`connectors/custom.blender/bin/proxy_connect.py` mengatasi ini: ia dipakai
sebagai `ProxyCommand` SSH (`ssh -o ProxyCommand="python3
proxy_connect.py %h %p" <user>@<IP-TAILSCALE-PC-ANDA>`) dan meneruskan
koneksi lewat proxy runtime ke tunnel Tailscale (port 3130). Skrip ini
membaca proxy dari environment variable `HTTPS_PROXY` — kredensial proxy
tidak pernah ditulis di file atau dicetak ke log. Kalau mesin utama sudah
langsung berada di tailnet, skrip ini tidak diperlukan.

### 4.1 Pipeline render langkah-demi-langkah

```
0. Baru pertama kali? node render-cli.mjs init <slug> --style <style>
   (scaffold proyek: engine + naskah template + timings)
1. Narasi: node render-cli.mjs narrate <folder-video>
   --ref-audio <sample-suara-3-15-dtk> (k1..k8 + timings dari durasi asli)
2. Preview: node render-cli.mjs preview <folder-video>
   (1 frame per adegan + montage)
3. Verifikasi preview DARI PIKSEL (baca gambarnya!)
4. Perbaiki engine dari koreksi → preview ulang
5. Render penuh di PC render — SATU COMMAND:
   node render-cli.mjs render <folder-video>
   (di dalam: deteksi spek → render 2100 frame paralel → encode
   video-only → mix audio → mux → QA, semua di PC render)
6. Download file final <slug>.mp4 ke mesin utama (scp download)
7. Cek lagi hasil JSON render-cli (terutama QA) sebelum menunjukkan video
8. Paket upload: node render-cli.mjs upload-package <folder-video>
9. Tunjukkan video jadi ke user → approval → baru upload
```

Perintah pendukung: `doctor` (cek kesiapan mesin sebelum render),
`estimate` / `render --dry-run` (rencana + estimasi waktu, tanpa render),
`timings` (regenerasi timings dari durasi narasi asli), `queue` (render
beberapa video BERURUTAN — paralel di GPU integrated malah saling
melambatkan), `thumb` (kandidat thumbnail), `clean` (arsipkan frame ke
frames.zip setelah QA lolos, lalu hapus PNG-nya). Setiap command diakhiri
satu JSON summary; semua error menjelaskan APA yang salah, KENAPA penting,
dan BAGAIMANA cara memperbaikinya.

### 4.2 Transfer file ke PC render — SATU-SATUNYA cara aman

**Masalah yang sudah terbukti:**

- `scp` **upload** nge-hang selamanya ("Sending subsystem: sftp" —
  subsystem sftp PC tidak merespons upload).
- Upload bulk via SSH stdin macet di atas ~200 KB.
- PowerShell `$input | Set-Content -Encoding UTF8` **MERUSAK semua
  karakter non-ASCII**: `$input` men-decode stdin sebagai cp437, lalu
  Set-Content menulis ulang sebagai UTF-8. Terbukti dari byte: "…"
  menjadi "ΓÇª", "→" menjadi "ΓåÆ". **JANGAN PERNAH pakai cara ini
  untuk file yang mengandung karakter UTF-8** (teks Indonesia dengan
  tanda baca, em dash, dsb.). Cara ini aman HANYA untuk file ASCII murni.
- `cmd /c type > file` GAGAL (cmd `type` butuh argumen nama file, tidak
  bisa baca stdin). `cmd /c copy con file` HANG selamanya (`con` adalah
  device konsol, bukan stdin).

**Cara yang benar (satu-satunya yang aman untuk file UTF-8):**

1. Upload file ke file storage (link sementara, mis. 2 jam).
2. Di PC render, download dengan `curl.exe`:
   ```powershell
   curl.exe -L -o C:\Render\video-baru\index.html "<URL-FILE-STORAGE>"
   ```
3. **Verifikasi byte-exact setelah download** — bandingkan ukuran file
   dan hash (SHA256/MD5) dengan file aslinya. Kalau hash tidak cocok,
   download ulang. Periksa juga tidak ada mojibake: cari satu string
   Indonesia yang diketahui ada di file (mis. "Ketukan pertama datang
   sebelum tengah malam.") dan pastikan tampil utuh.
4. File yang TIDAK berubah (font, harness render) cukup di-copy dari
   folder video sebelumnya di PC yang sama — verifikasi hash-nya, tidak
   perlu upload ulang.

**Download dari PC render ke mesin utama:** `scp` **download justru
berfungsi normal**, termasuk file besar (27 MB dalam ~150 detik).
Pakai scp download untuk membawa video hasil encode kembali.

> **Catatan:** proses PowerShell/node lama yang masih jalan di PC render
> bisa mengunci file. Sebelum overwrite file, cek dulu:
> `Get-Process powershell,node`.

### 4.3 Render penuh — aturan yang tidak boleh dilanggar

- **Jalankan node di FOREGROUND di dalam sesi SSH yang dijaga terbuka
  selama render.** JANGAN PERNAH launch render lewat PowerShell
  `Start-Process` dari sesi SSH yang pendek — Windows job object akan
  membunuh node + browser saat sesi SSH peluncur berakhir (terbukti:
  render mati diam-diam di frame 26, tanpa error di log).
- **Pakai GPU lewat browser** (Brave/Chrome) — harness render memakai
  Playwright dengan executable browser PC render. Jangan pakai flag
  SwiftShader (software rendering) kalau GPU tersedia.
- **NODE_PATH tidak berlaku untuk ESM `import`** (hanya untuk CommonJS
  `require`). Kalau `playwright` gagal di-resolve, buat **symlink**
  `node_modules` di folder video ke folder yang berisi three +
  playwright-core, mis.:
  ```powershell
  New-Item -ItemType SymbolicLink -Path C:\Render\video-baru\node_modules `
    -Target C:\Render\Library\node_modules
  ```
- **Set environment variable lewat PowerShell `$env:`** — `cmd set`
  gagal ("executable doesn't exist"):
  ```powershell
  $env:RENDER_EXECUTABLE = "C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe"
  ```
- **Encode di PowerShell:** jangan pipe output ffmpeg ke `Select-Object`
  dengan `$ErrorActionPreference='Stop'` — ffmpeg menulis banner ke
  stderr dan itu memicu `NativeCommandError`. Redirect ffmpeg ke file log
  dan cek `$LASTEXITCODE`:
  ```powershell
  & ffmpeg.exe -y ... > encode.log 2>&1
  if ($LASTEXITCODE -ne 0) { throw "ffmpeg gagal, lihat encode.log" }
  ```
- Render **satu video dalam satu waktu**. Pengalaman: satu render berat
  saja sudah melambat di scene akhir (0,259 → 0,321 dtk/frame); dua
  render paralel di GPU kelas laptop kemungkinan saling berebut dan
  masing-masing lebih lambat.

**Kecepatan render referensi (terukur, Intel Iris Xe, via Brave):**

| Video | dtk/frame | Total 2100 frame |
|---|---|---|
| Sendang (ringan) | 0,220 | ~7,7 menit |
| Suara dari Sumur (paling cepat) | 0,199 | ~7 menit |
| Lorong Bambu | 0,245 | ~8,6 menit |
| Lampu Minyak | 0,230 | ~8 menit |
| Peti Gantung | 0,219 | ~7,7 menit |
| Jumat Kliwon (engine berat) | 0,400 | ~14 menit |
| Wayang Kulit (scene layar berat) | 0,320 | ~11,2 menit |

> **Catatan soal resource:** render adalah JavaScript single-thread.
> Di Task Manager PC 4-core/8-thread, CPU akan terlihat ~19% (satu core
> penuh) dan GPU ~0% (canvas 2D adalah kerja CPU, GPU hanya compositing).
> **Itu normal, bukan masalah.** Bukan berarti PC tidak bekerja maksimal
> — satu core-nya sudah mentok, core lain tidak bisa dipakai karena frame
> harus digambar satu-satu secara berurutan.

### 4.4 Encode + mix + mux (perintah ffmpeg yang sudah terbukti)

Semua perintah di bawah ini sudah dijalankan otomatis oleh `render-cli`
di PC render (langkah 5 di Bagian 4.1). Bagian ini mendokumentasikan
bentuk yang sudah terbukti — pakai manual hanya kalau satu langkah di
render-cli gagal dan perlu dijalankan ulang sendiri.

**Encode video-only di PC render** (crf 18, tanpa `-movflags +faststart`,
tanpa `filter_complex` — keduanya pernah merusak hasil encode):

```bash
ffmpeg -y -framerate 30 -start_number 0 -i frames/frame-%04d.png \
  -frames:v 2100 -t 70 -c:v libx264 -pix_fmt yuv420p -crf 18 \
  -preset medium video-only.mp4
```

**Mix audio (70,0 detik persis):** letakkan klip narasi
k1–k8 pada waktu mulai adegannya masing-masing, biarkan jeda antar adegan
**hening**. Perintah `amix` melemahkan audio ~3 dB meskipun
`normalize=0` — perbaiki dengan `volume=1.4125` (+3 dB) setelah `amix`:

```bash
ffmpeg -y -i k1.wav -i k2.wav -i k3.wav -i k4.wav \
  -i k5.wav -i k6.wav -i k7.wav -i k8.wav \
  -filter_complex "[0]adelay=0|0[a0];[1]adelay=8000|8000[a1];[2]adelay=18000|18000[a2];[3]adelay=30000|30000[a3];[4]adelay=39000|39000[a4];[5]adelay=51000|51000[a5];[6]adelay=57000|57000[a6];[7]adelay=65000|65000[a7];[a0][a1][a2][a3][a4][a5][a6][a7]amix=inputs=8:normalize=0,volume=1.4125,apad=whole_dur=70[a]" \
  -map "[a]" -t 70 -ar 44100 -ac 2 mix.wav
```

> Ganti angka `adelay` (dalam milidetik) dengan **scene start asli**
> tiap video — ambil dari `timings.js` yang sudah diregenerasi dari
> durasi narasi asli. Contoh di atas memakai scene start 0/8/18/30/39/
> 51/57/65 detik (Jumat Kliwon). Verifikasi mix: durasi persis 70,0
> detik, mean sekitar −17 sampai −18 dB, max sekitar −1,5 sampai
> −1,9 dB, tidak clipping.

**Mux audio + video** (video-only dari PC render + mix.wav):

```bash
ffmpeg -y -i video-only.mp4 -i mix.wav \
  -c:v copy -af apad=whole_dur=70 -c:a aac -b:a 192k video-jadi.mp4
```

**Ekstraksi frame untuk QA** — selalu pakai `-vsync 0`:

```bash
ffmpeg -y -vsync 0 -i video-jadi.mp4 -vf "select='eq(n\,300)+eq(n\,990)+eq(n\,1440)'" -vsync 0 qa-frame-%02d.png
```

### 4.5 QA checklist (semua harus lolos sebelum video ditunjukkan)

- [ ] **Full decode 0 error** (`ffmpeg -v error -i video-jadi.mp4 -f null -`).
- [ ] **Durasi persis** (70,000000 detik untuk video 70 detik) dan resolusi
      1080×1920, 30 fps, stream h264 + AAC.
- [ ] **Verifikasi file final punya stream AUDIO** (`ffprobe` harus
      menunjukkan `aac,audio` — bukan cuma `h264,video`). Pernah terjadi:
      file video-only yang bisu terlanjur di-upload karena nama file
      mirip. Bedakan nama file dengan jelas (`video-only.mp4` vs
      `video-jadi.mp4`) dan cek stream-nya setiap kali.
- [ ] **Audio sinkron:** spot-check narasi di awal adegan (K1 di ~0–6
      detik terdengar) + klip twist (S6) terdengar di waktu adegannya +
      satu hold yang **harus hening** (level sekitar −91 dB).
- [ ] **Subtitle benar dari PIKSEL render:** baca 3 frame dari video
      final (mis. frame 300, 990, 1440) — ejaan benar, spasi tidak
      ketelan, dialog emas + chip pembicara benar.
- [ ] **Flash + blackout dicek per NOMOR FRAME** (bukan per waktu `-ss` —
      ffmpeg `-ss` memilih frame BERIKUTNYA, bukan frame yang diminta):
      flash di **frame 2084** (t=69,45 dtk, putih 255), blackout dari
      **frame 2085** (t=69,5 dtk) sampai akhir (hitam, mean 0).
- [ ] **Tidak ada mojibake** (karakter rusak) di teks mana pun.
- [ ] **Tidak ada kaki melayang / karakter tercrop** (cek tiap adegan
      yang menampilkan karakter).

**Aturan upload TikTok (pelajaran dari video-video sebelumnya):**

- **Hashtag TIDAK BOLEH diketik manual** di caption — hashtag yang diketik
  manual tidak terbaca. Tambahkan hashtag lewat tombol **"#" Hashtags**
  di TikTok Studio, lalu **PILIH dari daftar saran dropdown** yang muncul.
  Mengklik "#" lalu mengetik nama tag juga salah.
- **Kalau sebuah tag tidak pernah muncul di saran dropdown, SKIP saja**
  (jangan dipaksakan). Contoh nyata: #VideoAffiliate dicoba berkali-kali
  tidak pernah muncul, akhirnya di-skip.
- **Format caption:** 3 baris — baris 1 teks caption, baris 2 hanya ".",
  baris 3 hashtag. Untuk video horor: caption simple dan singkat, satu
  baris, tanpa emoji.
- **Jangan edit postingan saat masih "under review"** — tombol Hashtag
  tidak bisa dibuka dan menyimpan edit bisa menghilangkan hashtag. Tunggu
  review selesai dulu.
- **Login TikTok:** user login sendiri di live browser. Jangan pernah
  minta password di chat. Sesi login tersimpan di profil browser yang sama.
- **Free tier ElevenLabs = non-komersial + wajib atribusi `elevenlabs.io`**
  kalau narasi memakai ElevenLabs.

---

## 5. Cara AI Agent Membantu User Membuat Prompt untuk Generate Animasi Berdasarkan Style

Bagian ini menjelaskan **cara kerja AI agent** (seperti yang menulis
panduan ini) saat membantu user membuat video — supaya orang lain bisa
memakai agent yang sama, atau meniru alurnya secara manual.

### 5.1 Alur kerja agent (langkah-demi-langkah)

1. **Tanya 4 hal ke user** (sebelum menulis apa pun):
   - **(a) Cerita/ide:** tentang apa videonya? Satu kalimat premis.
     Contoh: "Malam Jumat Kliwon, tiga ketukan datang ke pintu."
   - **(b) Style:** tawarkan pilihan dari Bagian 3.5 — Bayang Malam,
     Kacaurus, Herwanto, atau salah satu dari 8 style Lemo-Opuscar
     (scifi-toon, backrooms, paper-popup, tilt-shift, silhouette-rhythm,
     precise-mechanism, hardcore-info, microgame). Kalau user mengirim
     link video referensi, agent mempelajari dulu gayanya dari video itu
     (download, ekstrak frame, analisis piksel) sebelum menulis naskah.
   - **(c) Karakter:** siapa saja tokohnya? (nama, peran, ciri visual,
     pakaian). Untuk horor: 2–3 tokoh cukup.
   - **(d) Durasi:** default **~70 detik (8 adegan)**. Kalau user minta
     durasi lain, sesuaikan jumlah adegan.
2. **Agent menulis naskah** — 8 adegan, ~120 kata, 1 adegan / 1 twist,
   dialog dingin di klimaks, pertanyaan ke penonton di akhir (format
   Bagian 3.6). Agent menunjukkan naskah + rancangan visual ke user
   untuk disetujui **sebelum** generate apa pun.
3. **Agent membagi narasi** menjadi klip K1–K8 (satu per adegan) dan
   meng-generate-nya lewat VoiceStudio (Bagian 2.6) atau ElevenLabs.
   Agent mengukur **durasi asli** tiap klip dan membangun `timings.js`
   dari durasi asli itu (bukan estimasi).
4. **Agent membangun engine** (HTML + Canvas/Three.js) mengikuti style
   yang dipilih, lalu **render test frame** — satu frame per adegan.
5. **Agent memverifikasi test frame dari piksel** (membaca gambarnya),
   lalu **mengirim frame itu ke user untuk dicek**. Koreksi user
   (biasanya kalimat pendek seperti "badannya tercrop" atau "bayangnya
   melayang") diterjemahkan agent menjadi perubahan engine yang konkret.
6. **Agent memperbaiki engine, render ulang frame yang kena, verifikasi
   lagi, kirim lagi** — sampai user setuju.
7. **Baru setelah user setuju, agent menjalankan render penuh**
   (Bagian 4), encode, mix/mux, QA, lalu **menunjukkan video jadi ke
   user**. Upload ke TikTok hanya setelah user menyetujui video jadi.

### 5.2 Template prompt siap copy-paste (isi [...] dengan ceritamu)

#### Template umum (pakai untuk semua style)

```
Buatkan video animasi vertikal 1080x1920, 30 fps, durasi ~70 detik,
8 adegan, tentang [PREMIS SATU KALIMAT].
Style: [NAMA STYLE dari Bagian 3.5].
Karakter: [NAMA + CIRI VISUAL + PAKAIAN, satu baris per tokoh].
Satu twist di adegan 6: [TWIST SATU KALIMAT].
Akhiri dengan pertanyaan ke penonton: [PERTANYAAN].
```

#### Template Bayang Malam (horor 2D flat wayang)

```
Buatkan video horor animasi 2D flat gaya wayang, vertikal 1080x1920,
30 fps, ~70 detik, 8 adegan, tentang [PREMIS].
Palet: nyaris hitam total (#000000/#202020) + aksen amber lampu minyak.
Karakter memanjang, wajah minimal, siluet hitam tanpa wajah untuk figur
menakutkan. Setting: [DESA/RUMAH/HUTAN JAWA].
Pacing SANGAT lambat, stillness dan hening sebagai alat horor, TANPA
jump scare. Klimaks: dialog dingin "[KALIMAT DINGIN]".
Subtitle: serif putih tanpa pill untuk narasi, dialog emas + chip nama
pembicara. Judul seri "[JUDUL]" persisten di atas. Flash di total-0,55
detik, blackout di total-0,5 detik.
```

#### Template Kacaurus (kartun 3D blocky)

```
Buatkan video kartun 3D blocky vertikal 1080x1920, 30 fps, ~60 detik,
tentang [PREMIS].
Karakter: kepala kubus membulat ~40% tinggi badan, badan kotak pendek,
mata hitam bulat besar + highlight putih, blush pink, kostum detail
([SERAGAM/BATIK/NAME TAG]).
Kamera dekat eye-level, karakter mengisi frame. Palet hangat jenuh
(krem/coklat/hijau). Subtitle caps tebal ALL CAPS (putih outline hitam
untuk narasi, ORANYE untuk dialog) + chip nama pembicara.
```

#### Template Herwanto (explainer motion-graphics)

```
Buatkan video explainer 2D vertikal 1080x1920, 30 fps, ~60 detik,
tentang [TOPIK, mis. "cara ..."].
Palet: latar navy gelap (#0A1628), dot/grid biru samar, aksen cyan,
checkmark hijau #22C55E. Kartu rounded, border biru tipis.
Judul besar putih bold + eyebrow "LANGKAH n". Caption kata-per-kata
bold putih di pill gelap, kata aktif di-highlight. Top bar + bottom
stepper 5 pill bernomor. Hard jump cut antar langkah, tanpa dissolve.
Narasi cepat dan kontinu (~3-4 kata/detik).
```

#### Template Lemo-Opuscar — Sci-Fi Toon (animasi kartun)

```
Buatkan video kartun 2D vertikal 1080x1920, 30 fps, ~60 detik, tentang
[PREMIS: tujuan kecil yang remeh dikejar dengan cara sci-fi yang absurd].
Outline tebal ~7 px yang "boiling" (bergerak tiap frame), fill flat,
mata putih besar + pupil kecil. Karakter gerak 12 fps, kamera 24 fps.
SATU palet (3-5 warna) per dunia/adehan, beda hue DAN value tiap pindah.
Komedi dialogue-driven + reaction close-up setelah tiap gambar absurd;
hening = punchline. Subtitle: sans berat membulat, putih + outline hitam,
pill pembicara warna karakter.
```

#### Template Lemo-Opuscar — Backrooms (horor tingkat atas)

```
Buatkan video horor found-footage vertikal 1080x1920, 30 fps, ~60 detik,
tentang [PREMIS: seseorang di tempat biasa yang terasa salah].
Format: rekaman camcorder VHS 1990-an first-person, 4:3 pillarbox, ruang
kosong fluorescent tak berujung. TANPA monster, TANPA jump scare, TANPA
score. Takut dari kekosongan + pengulangan + ATURAN di dinding yang makin
lama makin salah (tulis aturan sebagai teks dalam frame, tahan >= 3-4
detik). Satu hue sakit dominan + tepat SATU warna jenuh sebagai sinyal.
OSD (REC/baterai/jam) adalah plot. Hening digital total >= 1 detik
dengan caption [SILENCE] adalah alat terkuat. Kehadiran hanya siluet jauh
yang "salah" 15-40%.
```

#### Template Lemo-Opuscar — Paper Pop-up (Paper Popup)

```
Buatkan video paper pop-up vertikal 1080x1920, 30 fps, ~60 detik, tentang
[PREMIS].
Dua dunia: meja nyata (lensa makro, DOF dangkal, cahaya hangat) + buku
yang halamannya mekar. Karakter kertas datar: border putih tebal, tepi
karton abu-abu, tinta coklat gelap. Pop-up naik DARI BELAKANG KE DEPAN.
Satu keluarga hue per spread; ganti halaman = ganti adegan. Berbalik =
flip scale.x (JANGAN rotation.y). Bayangan siluet potongan, bukan persegi.
Foley kertas (swish/thump/snap) sebagai SFX khas. Subtitle: sans membulat,
krem + outline coklat tebal.
```

#### Template Lemo-Opuscar — Tilt-Shift Miniature (animasi 3D)

```
Buatkan video 3D tilt-shift vertikal 1080x1920, 30 fps, ~60 detik, tentang
[PREMIS: satu tempat/sistem yang dilihat dari atas].
Kamera tinggi 45-55 derajat, pita tajam tipis + blur atas/bawah, warna
jenuh cerah, bayangan biru bersih. Time-lapse stutter: dunia update ~8 Hz,
kamera halus tiap frame. Gerakan khas: speed drop x40 -> x1 pada satu
detail. Orang = kapsul warna kecil. Jam time-lapse (x24 / x1) sebagai HUD.
Transisi: cut pada beat, speed ramp, dive/rise; hindari dissolve.
```

### 5.3 Cara iterasi (revisi) yang benar

- **Kirim test frame dulu, bukan video jadi.** User menilai dari gambar,
  bukan dari penjelasan. Satu frame per adegan sudah cukup untuk
  menangkap sebagian besar masalah.
- **Koreksi user biasanya pendek** ("badannya tercrop", "bayangnya
  melayang", "rumahnya terlalu simple"). Terjemahkan ke perubahan
  engine yang konkret, jangan dibalas dengan penjelasan panjang.
- **Perbaiki, render ulang frame yang kena, verifikasi dari piksel,
  kirim lagi.** Jangan render ulang semua frame kalau hanya satu adegan
  yang berubah.
- **Render penuh hanya setelah user setuju** (kata-kata seperti "yaudah
  lanjut aja" atau "oke bagus"). Kalau user diam, itu BUKAN persetujuan
  — tanyakan lagi.
- **Jangan pernah upload ke mana pun sebelum user menyetujui video
  jadi.** Tunjukkan video jadi, tunggu approval, baru upload.

---

## 6. Struktur File & Sample Suara (di luar MD)

### 6.1 Isi ZIP

```
panduan-animasi.zip
├── 02-PANDUAN-ANIMASI.md          <- file ini
├── samples/
│   ├── README.md               <- daftar sample: nama file, durasi,
│   │                              karakter suara, transkrip (kalau diketahui)
│   ├── sample-narator-horror-female.mp3        (17,48 dtk — pakai versi ref14s)
│   ├── sample-narator-horror-female-ref14s.mp3 (14,00 dtk — referensi yang dipakai)
│   ├── sample-briand-roy-male.mp3
│   ├── sample-siti-female.mp3
│   └── ... (11 file sample lainnya — total 15 file)
├── notebook/
│   └── Voice-Notebook.ipynb
├── render-farm/
│   ├── render-farm.mjs         <- orchestrator render paralel (CLI untuk AI agent)
│   ├── detect-specs.mjs        <- deteksi spek PC + hitung worker
│   ├── render-all.mjs          <- harness render (terima RENDER_PORT)
│   └── README.md
├── render-cli/
│   ├── render-cli.mjs        <- CLI fullstack untuk AI agent (satu command = video jadi + QA)
│   ├── detect-specs.mjs      <- deteksi spek PC + hitung worker
│   ├── render-all.mjs        <- harness render (terima RENDER_PORT)
│   ├── ffmpeg-pipeline.mjs   <- encode + mix + mux + QA (ffmpeg)
│   ├── scaffold.mjs          <- init: scaffold video pertama (4 style)
│   ├── narrate.mjs           <- narrate (VoiceStudio/ElevenLabs) + timings
│   ├── preview.mjs           <- preview (1 frame/adegan + montage) + thumb
│   ├── ops.mjs               <- doctor, estimate, clean, upload-package
│   └── README.md             <- quickstart "video pertama" untuk AI pemula
├── skills/
│   ├── vaio-shorts/            <- standar produksi video Shorts (10 aturan wajib, cara render: render-cli)
│   ├── lemo-opuscar/           <- 8 style film + STYLES.md (deep dive)
│   ├── hyperframes/            <- motion graphics & 3D cartoon video
│   ├── cartoon-3d-short/       <- Shorts kartun 3D (formula Ricks Clips)
│   ├── kinetic-mograph-master/ <- kinetic motion graphics (Remotion)
│   ├── motionmaxxing/          <- timing & easing gerakan per frame
│   ├── remotion/               <- framework video berbasis kode
│   ├── gsap-core/              <- animasi GSAP
│   ├── video-short/            <- talking-head jadi Shorts vertikal
│   ├── captions/               <- caption/subtitle
│   ├── blender/                <- kendalikan Blender di PC render via MCP
│   ├── redz-animation-kit/     <- 18 style guide S01-S18 Three.js/Blender + prompt cards (text-only, lihat CATATAN-INTERNAL.md)
│   ├── animation-repos/        <- katalog repo animasi
│   └── dream-loop/             <- workflow nilai-perbaiki model 3D (director + judge)
└── connectors/
    └── custom.blender/         <- connector Blender MCP (butuh Tailscale, lihat Bagian 4.0)
        ├── CONNECTOR.md
        ├── connector.yaml
        ├── tools.json
        └── bin/
            ├── client.py
            └── proxy_connect.py  <- penghubung SSH lewat proxy ke tunnel Tailscale
```

### 6.2 Folder `samples/` — sudah disertakan (15 file + README.md)

- Folder `samples/` **sudah berisi file nyata** dalam paket ini: **15 file
  MP3 + `samples/README.md`**. Bukan folder kosong — tidak perlu diisi
  sendiri.
- **Isi:** 7 suara perempuan, 7 suara laki-laki, 1 suara netral (sudah
  termasuk versi potong 14 detik untuk narator horor perempuan, lihat
  bawah). Tabel lengkap dengan durasi masing-masing ada di
  `samples/README.md`.
- ⚠️ **Sample narator horor perempuan:** file aslinya
  `sample-narator-horror-female.mp3` berdurasi **17,48 detik — melebihi
  batas 15 detik VoiceStudio**. Yang dipakai sebagai referensi adalah
  `sample-narator-horror-female-ref14s.mp3` (**14,00 detik persis**).
- **Syarat tiap file sample:** 3–15 detik, satu pembicara, bersih,
  `.wav` atau `.mp3`. Kalau file aslinya lebih dari 15 detik, potong
  jadi ≤ 15 detik dan simpan versi potongannya sebagai file referensi.
- **Catat di `samples/README.md`:** untuk tiap file — nama file, durasi
  persis, karakter suara (mis. "narator horor perempuan, lambat"), dan
  **transkripnya kalau diketahui**. Kalau transkrip tidak diketahui,
  tulis "transkrip tidak diketahui — pakai auto-transcribe (kosongkan
  ref_text)". Jangan pernah mengarang transkrip.
- Sample yang bagus: narasi kontinu (bukan potongan kata), satu jeda
  pendek boleh ada, level mean sekitar −19 dB, peak tidak clipping
  (max sekitar −0,7 dB).

### 6.3 Folder `notebook/`

- Berisi file `Voice-Notebook.ipynb` (41 cell: 18 markdown + 23 code) —
  notebook asli VoiceStudio untuk Colab/Kaggle.
- File ini **sudah dibersihkan** sebelum masuk paket: token Cloudflare di
  cell 7 diganti placeholder `[TOKEN-ANDA-DI-SINI]`, dan output cell lama
  yang mengandung string mirip token sudah dihapus. Tidak ada token aktif
  di dalam file ini.
- **Sebelum membagikan ZIP ini ke orang lain:** (1) pastikan cell 7 hanya
  berisi placeholder `[TOKEN-ANDA-DI-SINI]` — bukan token asli; (2)
  **rotate/revoke token Cloudflare lama di dashboard Cloudflare** supaya
  token yang pernah tertulis di notebook asli tidak bisa dipakai lagi.
  Jangan pernah membagikan ZIP yang masih berisi token aktif.
- **Cara memakai:** upload file ini ke Colab/Kaggle (lihat Bagian 2.1),
  isi token Cloudflare milikmu sendiri di cell 7, dan isi HF token di
  cell 4 kalau perlu.

---

## 7. Troubleshooting

| Gejala | Penyebab (kemungkinan) | Yang dilakukan |
|---|---|---|
| API mengembalikan **HTTP 530 / 1033** | Runtime Colab/Kaggle idle-disconnect (~90 menit tidak dipakai) atau tunnel `cloudflared` mati | Buka notebook, jalankan ulang cell backend (cell 5) sampai "Backend is up", lalu cell tunnel (5b/6). Jangan generate sebelum `/health` merespons `ok`. |
| API mengembalikan **HTTP 502 / Connection Error** | Backend atau tunnel berhenti | Sama seperti di atas: re-run cell 5 + cell 5b. |
| API mengembalikan **HTTP 524 (Cloudflare timeout)** | Cloudflare timeout saat generate | **Jangan ulangi lewat Cloudflare.** Generate lewat jalur lokal: SSH tunnel `ssh -L 13900:127.0.0.1:3900 <user>@<IP-PC>` lalu POST ke `http://127.0.0.1:13900/generate` dengan timeout panjang (290 detik). Backend hanya listen di `127.0.0.1:3900`, jadi akses langsung ke `<IP-PC>:3900` tidak bisa. |
| API mengembalikan **HTTP 403 `model_licence_required`** | Sesi Colab restart dan lisensi model `k2-fsa/OmniVoice` belum diterima | Jalankan acceptance call di dalam Colab: `http://127.0.0.1:3900/models/licenses/accept`. |
| Generate pertama sangat lambat | Cold load model (~60–90 dtk di server) | Normal. Set timeout client 180–300 detik. Klip berikutnya akan cepat (5–11 dtk) setelah backend hangat. |
| Klip hasil generate hening / volumenya aneh | Referensi buruk, atau `ref_text` salah | Cek level klip (mean harus sekitar −14 sampai −19 dB). Generate ulang sekali. Kalau `ref_text` dipakai, pastikan transkripnya PERSIS sama dengan audio referensi; kalau ragu, kosongkan `ref_text` (auto-transcribe). |
| **Approval upload kedaluwarsa** (file tidak ter-upload) | Kartu approval tidak dijawab dalam ~30 menit | Jalankan ulang upload sambil memantau kartu approval dan setujui langsung saat muncul. Jangan retry diam-diam berkali-kali — tiap percobaan butuh approval baru. |
| `scp` upload nge-hang | Subsystem sftp PC tidak merespons | Jangan pakai scp upload. Pakai cara Bagian 4.2 (file storage + `curl.exe` di PC). |
| `scp` download stall di tengah jalan | Koneksi putus / runtime restart | Kill proses scp-nya, lalu **retry langsung** — retry biasanya sukses dalam < 2 menit. Jangan menunggu stall terlalu lama (batas ~2 menit tanpa progres). |
| Render mati diam di frame kecil (mis. frame 26) | Render di-launch lewat `Start-Process` dari sesi SSH pendek (Windows job object membunuh proses saat sesi peluncur berakhir) | Jalankan node di **FOREGROUND** di dalam sesi SSH yang dijaga terbuka selama render (Bagian 4.3). |
| `playwright` gagal di-resolve ("executable doesn't exist" / modul tidak ditemukan) | `NODE_PATH` tidak berlaku untuk ESM `import`; atau env var di-set lewat `cmd set` | Buat symlink `node_modules` ke folder yang berisi three + playwright-core (Bagian 4.3). Set env var lewat PowerShell `$env:` — bukan `cmd set`. |
| Encode PowerShell gagal (`NativeCommandError`) | Output ffmpeg di-pipe ke `Select-Object` dengan `$ErrorActionPreference='Stop'` (ffmpeg menulis banner ke stderr) | Redirect ffmpeg ke file log dan cek `$LASTEXITCODE` (Bagian 4.3). |
| Mojibake (karakter rusak: `…` → `ΓÇª`) | File UTF-8 ditransfer lewat PowerShell `$input \| Set-Content` (decode cp437) | Jangan pernah pakai cara itu untuk file UTF-8. Transfer ulang byte-exact via file storage + `curl.exe` (Bagian 4.2). |
| Audio mix terdengar pelan (~3 dB lebih lemah) | `amix` melemahkan audio meskipun `normalize=0` | Tambahkan `volume=1.4125` (+3 dB) setelah `amix` (Bagian 4.4). |
| Subtitle spasi ketelan ("KALIANSEPERTIBEBEK") | Kata aktif yang membesar tidak dihitung lebarnya dengan skala saat layout | Hitung lebar kata aktif **dengan** skalanya (Bagian 3.4). Verifikasi dari piksel render. |
| Flash/blackout tidak di tempat yang benar | Dicek dengan `ffmpeg -ss` (memilih frame BERIKUTNYA) | Cek per **nomor frame** dengan filter `select` (frame 2084 = flash, frame 2085+ = blackout untuk video 70 detik). |
| File video yang di-upload ke TikTok bisu | Yang dikirim adalah file video-only, bukan file final | Bedakan nama file dengan jelas dan **cek `ffprobe`**: file final HARUS punya stream `aac,audio` (Bagian 4.5). |
| Hashtag tidak terbaca di TikTok | Hashtag diketik manual di caption | Tambah hashtag lewat tombol **"#" Hashtags** + pilih dari dropdown (Bagian 4.5). Kalau tag tidak muncul di saran, skip. |
| Tidak bisa edit postingan TikTok | Video masih "under review" | Tunggu review selesai dulu, baru edit. |

---

## Penutup

Panduan ini adalah hasil dari puluhan jam percobaan nyata — termasuk semua
kesalahan yang tercantum di atas. Kalau kamu mengikuti pipeline-nya
apa adanya (naskah → narasi → engine → test frame → render penuh → QA →
approval → upload), kamu akan mendapatkan video yang sama kualitasnya
dengan yang dibuat di sini.

Tiga hal yang paling sering menentukan berhasil tidaknya sebuah video:

1. **Test frame dulu, render penuh belakangan.** Satu frame yang dicek
   dengan benar menghemat berjam-jam render ulang.
2. **Narasi tidak pernah dipercepat.** Kalau naskah tidak muat, pendekkan
   naskahnya.
3. **Verifikasi dari piksel.** Jangan percaya angka — lihat gambarnya.

Selamat membuat animasi dengan NakunSkill.

`- NakunSkill -`

---

*Panduan ini disusun dari: VoiceStudio API Instructions, skill vaio-shorts
(10 aturan + gaya Kacaurus/Herwanto), analisis gaya Bayang Malam, skill
lemo-opuscar + analisis 8 style, naskah & rancangan "Jumat Kliwon",
dan log render 7 video horor (Jumat Kliwon + 6 video seri). File sample
suara dan notebook ada di ZIP yang sama dengan file ini, di luar file MD.*
