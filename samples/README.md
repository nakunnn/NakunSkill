# Sample Suara (Voice Reference)

Folder ini berisi file audio referensi untuk voice cloning di VoiceStudio
(`ref_audio` pada endpoint `/generate`). Semua file: MP3, mono, 44,1 kHz.

## Aturan pakai

- **Durasi referensi HARUS 3–15 detik.** File yang lebih panjang dari 15 detik
  TIDAK bisa dipakai langsung — pakai versi `ref14s` yang sudah dipotong,
  atau potong sendiri dengan:
  `ffmpeg -i sample-xxx.mp3 -t 14 -c:a libmp3lame -q:a 2 sample-xxx-ref14s.mp3`
- **Transkrip (`ref_text`) TIDAK diketahui** untuk semua sample di sini.
  Jangan mengarang transkrip. Kosongkan `ref_text` saat generate supaya
  backend men-transcribe otomatis.
- Semua sample di bawah ini adalah suara yang berbeda (sudah dicek hash-nya —
  tidak ada file duplikat, meskipun ada yang durasi/ukurannya kebetulan sama).

## Daftar sample

### Perempuan (female)

| File | Durasi | Keterangan |
|---|---|---|
| `sample-siti-female.mp3` | 4,05 dtk | Siti |
| `sample-citra-female.mp3` | 4,83 dtk | Citra |
| `sample-timun-mas-female.mp3` | 9,09 dtk | Timun Mas |
| `sample-yiyi-female.mp3` | 9,09 dtk | Yiyi |
| `sample-sirni-female.mp3` | 10,19 dtk | Mbok Sirni |
| `sample-narator-horror-female.mp3` | 17,48 dtk | **MELEBIHI batas 15 dtk — jangan pakai langsung** |
| `sample-narator-horror-female-ref14s.mp3` | 14,00 dtk | Versi potong dari file di atas — **pakai yang ini** untuk narator horor perempuan |

### Laki-laki (male)

| File | Durasi | Keterangan |
|---|---|---|
| `sample-briand-roy-male.mp3` | 3,71 dtk | Briand Roy (juga dipakai di ElevenLabs) |
| `sample-finn-male.mp3` | 3,87 dtk | Finn |
| `sample-denas-male.mp3` | 4,60 dtk | Denas |
| `sample-ucan-male.mp3` | 4,60 dtk | Ucan |
| `sample-narator-male.mp3` | 4,75 dtk | Narator laki-laki |
| `sample-petapa-male.mp3` | 8,99 dtk | Petapa |
| `sample-buto-ijo-male.mp3` | 9,80 dtk | Buto Ijo |

### Netral / tanpa label gender

| File | Durasi | Keterangan |
|---|---|---|
| `sample-narator.mp3` | 9,33 dtk | Narator (tanpa label gender di nama file) |

## Rekomendasi pemakaian

- **Narasi horor (perempuan):** `sample-narator-horror-female-ref14s.mp3`
  (sudah dipakai untuk seri horor 7 video — Jumat Kliwon, Sendang, dst).
- **Narasi umum (laki-laki):** `sample-briand-roy-male.mp3` atau
  `sample-narator-male.mp3`.
- **Karakter:** pakai sample karakter sesuai perannya (Buto Ijo, Petapa,
  Timun Mas, Mbok Sirni, Siti, Finn).

## Menambah sample sendiri

1. Rekam/ambil audio suara yang jelas, tanpa musik latar, minimal 3 detik.
2. Potong jadi maksimal 15 detik (ideal 4–10 detik).
3. Simpan sebagai MP3 mono 44,1 kHz dengan nama `sample-<nama>-<male|female>.mp3`.
4. Tambahkan barisnya ke tabel di atas, dengan durasi yang sudah diukur
   (`ffprobe -v error -show_entries format=duration -of csv=p=0 file.mp3`).
5. Jangan menulis transkrip yang tidak kamu ketahui — kosongkan `ref_text`.
