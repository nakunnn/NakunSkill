# F5-TTS Indonesia API Guide (for AI Agents)

Panduan ringkas untuk AI agent yang memanggil server **F5-TTS Indonesia** dari notebook `F5TTS-Indo-Kaggle.ipynb` atau `F5TTS-Indo-Colab.ipynb`.

---

## 1. Base URL & Health Check

- **Lokal (dalam notebook):** `http://127.0.0.1:3900`
- **Publik (Cloudflare Tunnel):** `https://<random>.trycloudflare.com` (Quick Tunnel) atau Named Tunnel URL (mis. `https://tts.contoh-domain.id`).

**Wajib cek `GET /health` sebelum generate audio (timeout 10 detik):**

```json
{
  "status": "ok",
  "device": "cuda",
  "model_arch": "F5TTS_v1_Base",
  "voices": ["default", "narator_indo"]
}
```

- Jika timeout, connection refused, atau HTTP `502`/`530`: **jangan retry berulang-ulang**. Beritahu user untuk menjalankan ulang **Cell 5** (Cloudflare Tunnel) dan **Cell 6** (Launch Server) di notebook Kaggle/Colab.

---

## 2. Kelola Profil Suara (`GET /voices`, `POST /voices`)

### Daftar Profil Tersedia
- `GET /voices` → mengembalikan array JSON:
  ```json
  [
    {"name": "narator_indo", "ref_text": "Transkrip kalimat referensi."}
  ]
  ```

### Simpan Profil Suara Baru
- `POST /voices` (`multipart/form-data`):
  - `name` *(string, wajib)*: nama profil (karakter valid: huruf, angka, `_`, `-`).
  - `ref_audio` *(file, wajib)*: audio referensi bersih 6–10 detik (WAV/MP3, tanpa BGM/reverb; contoh ada di folder `samples/`). Server otomatis mengonversi ke mono 24 kHz WAV.
  - `ref_text` *(string, opsional tapi **sangat disarankan**)*: transkrip persis kalimat di `ref_audio` agar kloning suara & artikulasi Bahasa Indonesia akurat dan tidak memicu auto-transcribe tambahan.

---

## 3. Generate Audio (`POST /generate`)

Menggunakan `multipart/form-data` dan mengembalikan binary **`audio/wav`** langsung di response body.

### Field Form
| Field | Tipe | Default | Keterangan |
|---|---|---|---|
| `text` | `string` | *(wajib)* | Teks Bahasa Indonesia yang akan dibacakan. |
| `voice` | `string` | `null` | Nama profil dari `GET /voices`. Jika kosong, otomatis memakai `"default"` atau profil pertama yang tersimpan. |
| `ref_audio` | `file` | `null` | Klip audio referensi sekali pakai (*zero-shot*). Jika dikirim, menimpa `voice`. |
| `ref_text` | `string` | `null` | Transkrip `ref_audio` (opsional jika pakai `voice` yang sudah punya `ref_text`, atau biarkan kosong untuk auto-transcribe). |
| `speed` | `float` | `1.0` | Kecepatan bicara (`0.5` – `2.0`; `0.95`–`1.0` ideal untuk narasi). |
| `nfe_step` | `int` | `32` | Jumlah langkah denoising (`16`–`64`; `32` seimbang antara kualitas & kecepatan). |
| `cfg_strength` | `float` | `2.0` | Kekuatan mengikuti teks & referensi (`1.5`–`3.0`). |
| `seed` | `int` | `-1` | `-1` untuk acak, atau angka `>= 0` untuk hasil deterministik. |

### Response
- **Sukses (`200 OK`):** `Content-Type: audio/wav`, header `X-Gen-Time` (detik) & `X-Sample-Rate` (Hz).
- **Error (`400 Bad Request`):** `text` kosong atau belum ada profil suara referensi sama sekali (dan `ref_audio` tidak dikirim).

---

## 4. Endpoint OpenAI-Compatible (`POST /v1/audio/speech`)

Menggunakan `application/json` — kompatibel langsung dengan SDK resmi `openai`.

```json
{
  "model": "f5-tts-indo",
  "input": "Teks Bahasa Indonesia yang ingin dibacakan.",
  "voice": "default",
  "speed": 1.0,
  "response_format": "wav"
}
```

- `response_format`: `"wav"` (default) atau `"mp3"`.
- `voice`: nama profil dari `/voices`; alias seperti `"alloy"` otomatis jatuh ke `"default"` atau profil pertama yang tersedia.

---

## 5. Contoh Pemanggilan Siap Pakai

### `curl`
```bash
# 1. Cek health
curl -s https://YOUR_TUNNEL_URL/health

# 2. Daftarkan profil suara
curl -X POST https://YOUR_TUNNEL_URL/voices \
  -F "name=narator_pria" \
  -F "ref_audio=@samples/sample-narator-male.mp3" \
  -F "ref_text=Transkrip persis isi audio referensi."

# 3. Generate WAV dari profil tersimpan
curl -X POST https://YOUR_TUNNEL_URL/generate \
  -F "voice=narator_pria" \
  -F "text=Halo semuanya, ini contoh narasi bahasa Indonesia." \
  -F "speed=0.95" \
  -F "nfe_step=32" \
  -F "cfg_strength=2.0" \
  --output k1.wav
```

### Node.js (`fetch` + `FormData`, cocok untuk `render-cli` / pipeline otomasi)
```js
import fs from 'node:fs';

const BASE = process.env.F5TTS_URL || 'https://YOUR_TUNNEL_URL';

// 1. Cek health dulu
const healthRes = await fetch(`${BASE}/health`, { signal: AbortSignal.timeout(10_000) });
if (!healthRes.ok) throw new Error(`Backend down: HTTP ${healthRes.status}`);

// 2. Generate dengan profil tersimpan (atau lampirkan ref_audio Blob jika zero-shot)
const fd = new FormData();
fd.append('text', 'Halo semuanya, selamat datang di cerita hari ini.');
fd.append('voice', 'narator_pria');
fd.append('speed', '0.95');
fd.append('nfe_step', '32');
fd.append('cfg_strength', '2.0');

const res = await fetch(`${BASE}/generate`, {
  method: 'POST',
  body: fd,
  signal: AbortSignal.timeout(300_000),
});
if (!res.ok) throw new Error(`Generate failed (${res.status}): ${await res.text()}`);

fs.writeFileSync('k1.wav', Buffer.from(await res.arrayBuffer()));
```

### Python (`requests` & OpenAI SDK)
```python
import requests
from openai import OpenAI

BASE = "https://YOUR_TUNNEL_URL"

# Via POST /generate
r = requests.post(
    f"{BASE}/generate",
    data={"text": "Halo Indonesia, tes suara jernih.", "voice": "narator_pria", "speed": "1.0"},
    timeout=300,
)
r.raise_for_status()
with open("out.wav", "wb") as f:
    f.write(r.content)

# Via OpenAI SDK
client = OpenAI(base_url=f"{BASE}/v1", api_key="none")
speech = client.audio.speech.create(
    model="f5-tts-indo",
    voice="narator_pria",
    input="Tes endpoint OpenAI compatible.",
    response_format="wav",
)
speech.stream_to_file("out_openai.wav")
```

---

## 6. Perbedaan Parameter vs VoiceStudio (`render-cli/narrate.mjs`)

| Fungsi | VoiceStudio | F5-TTS Indonesia API |
|---|---|---|
| Profil tersimpan di `/generate` | `profile_id` | `voice` |
| Kelola profil | `GET/POST /profiles` | `GET/POST /voices` |
| Sampling steps | `num_step` | `nfe_step` |
| Guidance scale | `guidance_scale` | `cfg_strength` |
| Field tidak dipakai di F5-TTS | `language`, `effect_preset`, `instruct` | *(abaikan / jangan kirim)* |

> Endpoint VoiceStudio non-TTS (`/transcribe`, `/design/describe`, `/watermark/*`, `/longform/render`, `/audiobook`, `/dub/*`) **tidak tersedia** di server F5-TTS ini.

---

## 7. Aturan Penting untuk AI Agent

1. **Panggil secara berurutan (sequential), jangan paralel:** Server memakai satu `threading.Lock()` di GPU T4 agar tidak OOM; request paralel hanya akan mengantre dan berisiko timeout.
2. **Gunakan timeout besar (`180`–`300` detik):** Panggilan pertama (*cold load*) atau kalimat panjang butuh waktu lebih lama.
3. **Normalisasi teks Bahasa Indonesia sebelum dikirim:**
   - Eja angka & tahun: `"2026"` → `"dua ribu dua puluh enam"`, `"15%"` → `"lima belas persen"`.
   - Eja singkatan asing bila perlu agar pelafalan natural: `"AI"` → `"e-ai"` atau `"kecerdasan buatan"`.
   - Gunakan tanda baca `,`, `.`, `?`, `!` untuk mengatur intonasi dan jeda napas.
4. **Kualitas audio referensi:** Gunakan klip **6–10 detik**, vokal bersih tanpa musik latar/gema, dan emosi/tempo yang mirip dengan output yang diinginkan.
