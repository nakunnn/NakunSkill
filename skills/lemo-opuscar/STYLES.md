# Lemo-Opuscar — Analisis 8 Style untuk Shorts

**Sumber:** Lemo-Opuscar (lemomo-ai/lemo-opuscar) — 99 gaya film, masing-masing berupa style prompt (STYLE.md, 11 seksi) + film demo yang dibuat sepenuhnya dengan kode. Library terinstal di `~/lemo-opuscar/`; skill di `~/workspace/custom-skills/lemo-opuscar/SKILL.md`.

**Catatan penting — slug vs nama tampilan:** URL/slug folder tidak selalu sama dengan nama style-nya:
- `precise-mechanism` = **Color-Coded Mechanism**
- `hardcore-info` = **Line-Art Cutaway**
- `backrooms` = **Liminal Found Footage**

**4 style utama** (dipelajari mendalam, sesuai permintaan): **No. 4 scifi-toon** (animasi kartun), **No. 6 backrooms** (horor tingkat atas), **No. 7 paper-popup** (Paper Popup), **No. 8 tilt-shift** (animasi 3D). 4 lainnya ringkasan.

**Cara baca file ini:** tiap style punya "Aturan yang bisa dipakai ulang" — parameter konkret (warna, timing, easing, komposisi) yang bisa langsung diterapkan ke engine canvas/three.js (vertikal 1080×1920, 30 fps, render pc2). Bagian "Beda dengan gaya yang sudah dipakai" membandingkan dengan Bayang Malam (horor 2D flat wayang) dan Kacaurus (kartun 3D blocky) yang sudah dipakai.

---

# ★ No. 4 — Sci-Fi Sitcom Toon (ANIMASI KARTUN)

- **Slug:** `scifi-toon` · **Stasiun:** 08 Cartoons (No. 54) · **Demo:** *Coffee Run* (0:58) — seorang jenius jaded membuka portal cuma buat beli kopi, lalu jatuh ke dunia-dunia yang makin aneh.
- **File:** `~/lemo-opuscar/styles/scifi-toon/STYLE.md`

## Apa itu

Animasi TV 2D gaya adult-animation sci-fi sitcom (era adult-swim): karakter digambar tangan dengan **outline tebal yang "boiling" (bergerak-gerak)**, warna flat, duo yang reaksinya tidak cocok, satu portal yang bersinar, dan **satu palet per dunia**. Komedinya dari **dialog**, bukan slapstick: obrolan yang terasa improvisasi, interupsi, jeda canggung, reaction shot, eskalasi, dan reversal di detik terakhir. Mesin ceritanya: **tujuan kecil yang remeh dikejar dengan cara sci-fi yang absurd** — siapa pun yang bisa menyelesaikan apa pun memakainya untuk hal sepele, dan orang lain yang membayar harga emosionalnya.

**Bukan:** kartun anak (humor kering, jeda panjang), bukan anime (tidak ada mata berkilau), bukan vector explainer (garisnya boiling).

**Red line hak cipta (tidak bisa ditawar):** jangan pernah meniru karakter, siluet, kombinasi warna, nama, catchphrase, atau tampilan portal dari show yang sudah ada. Ciptakan cast, properti, dan alat portal sendiri.

## Bahasa visual

- **Garis:** nyaris hitam (hitam yang agak ungu paling bagus), ~7 px untuk karakter/properti, 4–6 px untuk detail background, round joins. **Lebar garis konstan di screen space** — close-up "digambar ulang" dengan bobot yang sama, tidak pernah di-scale.
- **Boiling line:** setiap outline di-resample di screen space (~7 px langkah) dan digeser sepanjang normal dengan noise frekuensi rendah, amplitudo ~1,7 px; siklus **3 gambar boiling pada 12 fps**. Semua boiling, termasuk pose diam dan background — frame diam tidak pernah mati.
- **Fill:** warna flat saja. Bayangan = bentuk gelap bermata keras (hard-edged) yang di-clip di dalam fill (satu per bentuk, menjauhi cahaya). Glow = 1–2 cincin tembus pandang flat, bukan gradien. Langit = **pita warna flat**.
- **Wajah:** mata putih besar (bersentuhan di tampilan 3/4), pupil 4–5 px, kelopak berat untuk deadpan, kantung mata. Mulut parametrik (buka, lebar, lengkung, miring) dengan interior, gigi, lidah. Alis membawa emosi.
- **Desain cast:** siluet harus terbaca dalam hitam solid. Tiap lead punya satu ide kostum absurd.
- **Portal** (atau alat pindah dunia apa pun): satu-satunya yang bersinar. Rim berbenjol dengan outline tebal, lengan spiral berputar, inti pucat, percikan yang mengorbit, tetesan, wash tembus pandang di atas adegan saat terbuka. Buka dengan overshoot lembut (~12%, back-ease ~0,3 dtk).

## Logika warna

- **Satu palet per dunia**, 3–5 warna, **berbeda maksimal dari dunia sebelumnya dalam hue DAN value**, supaya penonton membaca "kita pindah" hanya dari warna.
- Warna garis dan putih mata tidak pernah berubah antar dunia; sisanya boleh.
- Warna glow hanya milik alat perjalanan — tidak ada yang lain boleh memakainya.
- Palet yang sengaja hambar (beige, coklat) adalah lelucon tersendiri: pakai untuk dunia yang "mencurigakan normal".
- Contoh urutan dunia: lab sage → jelly magenta dan lime → oranye dan teal; atau kantor abu-abu → ultraviolet dan emas → mint dan coral → beige.

## Tipografi & subtitle

- Subtitle: tengah bawah, sans berat membulat (Baloo 2 ExtraBold ~50 px), putih dengan outline hitam ~11 px, seperti caption kartun itu sendiri, dengan **pill pembicara kecil** warna karakter (outline boiling) di kiri. Baris > ~1300 px dibungkus ke dua baris. Baris yang tumpang tindih menumpuk; yang lebih tua meredup ke ~70%.
- Timing: tahan ≥ max(1,8 dtk, durasi bicara + 0,6 dtk) untuk narasi; untuk dialog cepat, `max(audio + 0,35 dtk, 0,9 dtk + karakter/17)`. Potong di pergantian dunia dan **sebelum jeda hening**, supaya hening bermain di layar bersih.
- Judul: lettering display chunky yang muncul dengan langkah 12 fps pada hentakan musik. Hindari hijau asam + tetesan lendir + lettering gelembung goyang bersamaan (itu terbaca sebagai show tertentu).

## Kualitas gerak

- **Karakter on twos (12 fps):** pose, mulut, kedipan, siklus jalan, dan boiling melangkah pada 12 fps. **Gerakan kamera, pusaran portal, properti terbang, dan wipe on ones (24 fps).**
- **Akting di atas gerakan:** pose diam dengan perubahan kecil (kedutan mata, pupil bergeser, menelan ludah, tetes keringat). Idle life: bernapas (squash ±1%), anggukan yang didorong volume bicara.
- **Antisipasi → aksi** sebelum setiap gestur.
- **Squash & stretch** saat mendarat (squash cosinus yang meluruh ~22%), stretch saat terbang keluar portal; "tersedot" = scale ke arah pusat portal sambil stretch.
- **Lip-sync dari audio:** per baris, RMS (terbuka) dan spectral centroid (lebar vs bulat) pada 24 Hz, disampel pada waktu gambar 12 fps. Lebihkan untuk teriakan (mulut ×1,5–1,9).
- **Nervous jitter:** offset acak 12 fps sebesar 3–6 px plus pupil gemetar; amplitudo membesar dengan kepanikan.
- Yang tidak pernah bergerak dalam jeda dingin: semuanya kecuali boiling.

## Tata bahasa kamera

| Gerakan | Artinya | Dipakai untuk |
|---|---|---|
| Medium two-shot | hubungan; siapa bereaksi bagaimana | dialog; standoff; kesepakatan |
| Hard cut ke close-up | interupsi, wajah yang pecah | baris yang terpotong; realisasi; kebohongan |
| Insert extreme close-up objek | detail absurd | reveal; masalah itu sendiri; hasil yang salah |
| Reaction close-up | tawanya hidup di wajah | setelah setiap gambar absurd |
| Tight close-up + goyangan pendek pada satu kata | panik | kata kunci; alarm; teriakan |
| Rush zoom ke portal → swirl wipe | meninggalkan dunia | lompatan antar tempat/waktu/versi |
| Framing sama diulang lintas dunia | hanya dunianya yang berubah | montase; perbandingan; daftar |
| Push-in sangat lambat pada two-shot diam | hening dingin | jeda setelah reversal; pengakuan |
| Wide dengan alat + kedua lead dalam frame | seluruh situasi sekaligus | callback; jebakan; awal baru |
| Over-the-shoulder ke layar | membaca kabar buruk | pesan; readout |
| Whip pan antar dua wajah | argumen tumpang tindih | pertengkaran; taruhan; double take |

Aturan: **setiap gambar absurd diikuti reaction close-up.** Transisi lewat alat perjalanan (swirl wipe) atau hard cut; tanpa dissolve.

## Palet suara

- **Skor tersintesis, tanpa sampel.** Lead mirip theremin (sine + sedikit harmonik ke-2/ke-3, portamento legato ~70 ms, vibrato masuk ~150 ms setelah onset, spring reverb) di atas bass analog, arpeggio square-wave, dan drum machine retro. Mode minor dan garis kromatik cocok untuk tema utama.
- **Cue genre per dunia** (pilihan): gitar surf; akordeon polka; lullaby toy-piano; bossa lift (gitar nilon Karplus–Strong); swing brushed dengan vibes; tuba + slide whistle; Rhodes hangat + vokal "aah"; tremolo strings untuk panik.
- **Teknik:** beat pertama cue = cut; tempo yang mengunci cut ke grid; rule of three jadi machine-gun (stinger sama, makin pendek tiap kali).
- **Hening adalah punchline:** potong musik secara keras (termasuk ekor reverb) pada reveal dan jeda dingin. Sisakan hanya room tone (dengung fluorescent, detak jam, kulkas).
- **Foley (tersintesis):** portal buka (sub boom + noise tersapu turun + pusaran naik), hum, tutup "fwump", whoosh pusaran per wipe, pop/boing, glorp/squish basah, slurp, chomp, blink "blip", click-beep, kazoo sting, mainan berderit.
- **Suara:** two-hander dengan suara kontras — rendah, datar, lambat untuk lead deadpan; lebih tinggi dan cepat untuk yang gugup. Kompres, samakan RMS, tambah early reflection pendek supaya suara duduk di ruangan. Duck musik ~−7 dB di bawah dialog. Master −14 LUFS.

## Gerakan khas (native moves)

- **Dunia paralel.** Tiap lompatan = palet baru, cue baru, makhluk baru. Cocok untuk: versi-versi produk; karier yang bisa dimiliki; kota yang sama di lima era.
- **Kontras duo.** Deadpan vs panik: leluconnya ada di perbedaan reaksi. Cocok untuk: veteran vs karyawan baru; orang tua vs remaja; AI vs penggunanya.
- **Rule of three → machine-gun.** Dua jawaban salah yang lambat, lalu dunia satu detik dipotong pada beat dengan kata penolakan yang sama.
- **Dunia yang mencurigakan normal.** Polanya pecah; ketenangan adalah leluconnya.
- **Reversal udara mati.** Hening panjang setelah twist, lalu satu baris yang mengungkap nilai karakter.
- **Hardware sebagai barang rongsokan.** Teknologi pengubah dunia dipakai untuk pekerjaan remeh.
- **Tombol callback.** Baris terakhir mengulang baris pertama sehingga cerita melingkar.

## Jebakan (pitfalls)

- TTS membaca stutter hyphen sebagai kata — tulis suku kata ("buh, buh-broken"); eja ulang kata yang dirusak TTS.
- Whisper salah dengar klip sangat pendek kecuali diberi padding ~0,6 dtk hening.
- Interupsi sungguhan: generate baris yang diinterupsi LEBIH PANJANG dari yang dibutuhkan, lalu potong audionya di titik suara lain masuk.
- Overshoot pegas yang menelan aktor — pakai back-ease yang lembut.
- Makanan dan cairan butuh cue (detail permukaan, tetesan, uap) atau terbaca sebagai objek lain.
- Simbal square-wave aliasing jadi fizz 8–20 kHz yang kasar — pakai noise band-pass + sedikit FM.

## Beda dengan gaya yang sudah dipakai

| Aspek | Sci-Fi Sitcom Toon | Kacaurus (kartun) | Bayang Malam (horor) |
|---|---|---|---|
| Garis | Outline tebal ~7 px, **boiling** (bergerak tiap frame) | Outline tipis/halus, tidak boiling | Hampir tanpa outline, bentuk flat gelap |
| Warna | Flat, **satu palet per dunia**, kontras hue+value | Palet hangat jenuh, konsisten | Nyaris hitam + aksen amber |
| Gerak | Karakter 12 fps, kamera 24 fps | Gerak halus, kamera dekat eye-level | Sangat lambat, stillness |
| Komedi | Dialog-driven, reaction close-up, hening = punchline | Visual + dialog, ekspresi besar | Klimaks = dialog dingin |
| Subtitle | Sans berat membulat + outline hitam + pill pembicara | Caps tebal + chip pembicara | Serif putih / dialog emas + chip |

**Yang bisa dicuri untuk video Shorts:** boiling outline (membuat frame diam terasa hidup — cocok untuk Shorts yang frame-nya banyak diam), aturan "satu palet per adegan/dunia", reaction close-up setelah gambar absurd, dan hening sebagai punchline (sudah dipakai di horor, tapi di kartun ini jadi alat komedi).

## Aturan yang bisa dipakai ulang (untuk engine pengguna)

- Outline karakter ~7 px (di 1080 lebar), konstan di screen space; boiling: resample outline tiap ~7 px, geser sepanjang normal dengan noise frekuensi rendah amplitudo ~1,7 px, siklus 3 gambar pada 12 fps.
- Karakter digambar pada 12 fps (pose/mulut/kedip melangkah tiap 2 frame @30 fps render), kamera dan efek pada 24–30 fps.
- Satu palet (3–5 warna) per adegan/dunia; ganti hue DAN value saat pindah adegan supaya "lompatan" terbaca dari warna saja.
- Squash saat mendarat ~22% (cosinus meluruh); stretch saat terbang; antisipasi sebelum gestur.
- Subtitle: sans berat membulat, putih + outline hitam ~11 px, pill pembicara warna karakter; tahan ≥ max(1,8 dtk, bicara + 0,6 dtk).
- Setiap gambar absurd → reaction close-up. Hening (musik dipotong keras) sebelum reveal/punchline.

## Cocok untuk video Shorts

- **Shorts kartun komedi** (gaya baru di luar Kacaurus — lebih dewasa, dialog-driven, cocok untuk sketsa 2 orang).
- **Video affiliate/penjelas dengan duo** (deadpan vs panik = mis. host vs "pengguna baru" yang panik).
- **Serial "dunia paralel"** — satu masalah dilihat di 3–4 dunia dengan palet berbeda (format yang kuat untuk Shorts: tiap dunia 10–15 detik).

---

# ★ No. 6 — Liminal Found Footage / Backrooms (HOROR TINGKAT ATAS)

- **Slug:** `backrooms` (nama tampilan: **Liminal Found Footage**) · **Stasiun:** 10 Film & Tape (No. 64) · **Demo:** *Night Shift Orientation* (1:00) — karyawan night-shift baru merekam malam pertamanya di kantor kuning yang tak berujung, mengikuti aturan di dinding.
- **File:** `~/lemo-opuscar/styles/backrooms/STYLE.md`

## Apa itu

**Satu rekaman camcorder first-person** (VHS 1990-an, 4:3) yang ditemukan — dari ruang kosong yang tak berujung dan diterangi fluorescent. **Tidak ada monster yang mengejar. Tidak ada jump scare. Tidak ada score.** Ketakutan datang dari **kekosongan, pengulangan, aturan birokrasi, dan mesin kamera itu sendiri yang gagal di saat yang salah**. Dingin di tengkuk, bukan kaget. **Medianya adalah penceritanya**: fokus, eksposur, kerusakan tape, dan OSD (tampilan layar) membawa plot.

**Bukan:** film horor (tidak ada close-up monster, gore, jump scare, sting score), bukan potongan terminal ASCII/CRT (artefaknya tape dan lensa, bukan fosfor dan scanline), bukan reruntuhan (bersih adalah bagian dari gaya).

**Red line:** jangan pernah pakai kata "Backrooms", nomor "Level" wiki, nama entitas komunitas, atau organisasi/logo yang sudah ada di dalam film. Semua yang di layar (aturan, formulir, suara perusahaan, kehadiran apa pun) harus orisinal.

## Bahasa visual

- **Frame:** 4:3 pillarbox di dalam 1920×1080. Render 3D di resolusi rendah (mis. 720×540) lalu biarkan proses VHS upscale — resolusi rendah menyembunyikan kebersihan CG.
- **Ruang:** partisi sejajar sumbu di atas grid dengan celah dan potongan acak, pilar, plafon drop-ceiling dari ubin dengan panel lampu di interval teratur. Rute yang ditulis tangan melalui ruang yang diisi prosedural, supaya tiap pintu menunjukkan lebih banyak kekosongan.
- **Pencahayaan = ribuan lampu, tanpa bayangan:** simpan warna dan intensitas tiap panel di float texture; tiap fragmen menjumlah panel terdekat (emitter cosine × Lambert / (d² + ε)) plus bounce. Tanpa oklusi — cahaya ini datar. Variasi per lampu (beberapa % hangat/dingin/hijau), beberapa % mati, beberapa % berkedip. Ambient occlusion menggelapkan sambungan.
- **Fog mengikuti cahaya lokal:** warna fog × (cahaya lokal / rata-rata). Di mana lampu mati, kabutnya gelap, sehingga siluet di sana terbaca sebagai *lubang di dalam cahaya*. Background = fog × ~0,15, jadi koridor larut ke kegelapan, bukan dinding terang.
- **Peluruhan yang terkendali:** noda air di kaki beberapa dinding, pita berubah warna di bawah plafon, sambungan mengelupas yang jarang, beberapa ubin menguning atau hilang, serangga mati di diffuser. Persentase satu digit.
- **Materi cetak:** print laser kantor di kertas menguning, header sans condensed, nomor formulir dan revisi, aturan bernomor, baris penutup sopan dari "Management". Dipin atau ditempel.
- **Proses VHS camcorder** (bukan CRT): jitter garis kecil (≤ 0,25 px wobble frekuensi rendah), pita head-switching, tracking tear sesuai kebutuhan, barrel + vignette pada gambar tapi **bukan** OSD, blur luma + edge ringing, chroma terseret ke kanan, smear ringan, white balance melayang, noise AGC di gelap, dropout, black terangkat, clip lembut. Noise pada tape rate (30 fps). Tanpa scanline, tanpa mask RGB.
- **OSD:** font bitmap buatan tangan dengan outline hitam: titik REC, baterai, waktu dan tanggal. Generator judul camcorder memakai font yang sama, lebih besar.

## Logika warna

- **Satu hue sakit yang dominan** dari material lokasi (wallpaper mustard, hijau institusional, biru rumah sakit, laminasi beige), dengan trim lebih gelap dan lantai bernoda dari keluarga yang sama; plafon dan panel lampu nyaris putih dan sedikit hangat.
- **Tepat satu warna jenuh:** sinyal seperti lampu alarm merah, tanda darurat hijau, lampu peringatan amber. Hanya itu yang bloom (dorong emissive-nya cukup tinggi sampai melewati ambang bloom).
- White balance melayang; warna tidak pernah di-grade bersih.
- Contoh palet material: wallpaper `#d5bd66`, trim `#4d3d26`, karpet `#8c763c`; ubin kolam `#9fc7c0`, grout `#e6ece6`, air `#5e8f96`; koridor sekolah `#b9c49a`, loker `#6f7f66`, linoleum `#a89a7d`.

## Tipografi & subtitle

- **Closed caption (gaya CEA-608):** monospace (mis. IBM Plex Mono 600) ~42 px, putih di atas kotak hitam solid per baris, ≤ 32 karakter, di tengah dalam frame 4:3 di atas OSD. Tidak tersentuh noise tape (TV yang men-decode-nya). Tahan ≥ max(1,8 dtk, bicara + 0,6 dtk).
- **Tanda pembicara:** `[PA]` untuk pengumuman, italic untuk operator, deskripsi SDH dalam kurung (`[LIGHTS FLICKER]`, `[TAPE NOISE]`, `[SILENCE]`).
- **Aturan di pemberitahuan tidak diberi caption:** mereka adalah gambarnya. Terbaca di 1080p, ≥ 3–4 dtk tanpa tertutup. Untuk close-up **turunkan kamera supaya lensa sejajar dengan halaman**; menunduk ke lembar vertikal membuat kata jadi italic palsu.
- **Judul** adalah teks title-generator camcorder di atas shot pertama.

## Kualitas gerak

- **Satu take handheld yang kontinu.** Cut hanya terjadi di mana tape rusak: roll-in saat power on, tracking tear, REC off.
- **Handheld** = gaya berjalan (head bob beberapa cm, sway, roll kecil) + bernapas (~0,27 Hz) + tremor noise di beberapa frekuensi yang amplitudonya mengikuti kurva **fear**. Saat menahan napas, **bekukan semuanya**.
- **Melihat ke bawah** hanya menunjukkan ujung sepatu dan lantai, tidak pernah kaki.
- **Autofocus** = jarak fokus dianimasikan dengan overshoot: blur → lock → slip → lock. Blur datang dari menarik fokus *dekat*. Zoom menyempitkan FOV dan membuka aperture.
- **Lampu berkedip** sebagai blackout pendek (~0,1 dtk); auto-exposure menyusul dengan lag (~0,45 dtk) dan gain noise memompa.
- Benda bergerak sendiri dengan lambat (pintu > 1 dtk, eased), tidak pernah snap.

## Tata bahasa kamera

| Gerakan | Artinya | Dipakai untuk |
|---|---|---|
| POV berjalan di koridor | rutinitas, yang tak berujung | membangun ruang; waktu berlalu |
| Pan lambat dari detail ke ruang | skala; ruangnya berlanjut | reveal; pandangan pertama |
| Melirik ke bawah ke kaki | kepatuhan, penghindaran | mematuhi aturan; tidak melihat |
| Jongkok dan tahan pada teks cetak | membaca; birokrasi | aturan; kontradiksi |
| Zoom + focus hunting ke kejauhan | melihat / tidak melihat | kehadiran; keraguan |
| Framing identik setelah tear, hanya OSD yang berubah | waktu terhapus | lompatan; kehilangan |
| Belok, diam | ambang | pintu keluar; pilihan |
| Push-in lambat tanpa suara | tarikan sesuatu | pintu; tanda |
| Mundur sambil merekam | mundur, takut | meninggalkan ruangan; aturan dilanggar |
| Kamera diletakkan di permukaan, statis, merekam sendiri | ditinggalkan | operator pergi; penantian panjang |
| Whip ke arah suara, lalu tidak ada apa-apa | ekspektasi yang ditolak | suara tanpa sumber |

Framing: teks terbaca dan tidak tertutup; kehadiran apa pun kecil, jauh, dan di wilayah lampu mati. Transisi: hanya peristiwa tape.

## Palet suara

- **Tanpa score.** Hanya apa yang akan direkam tape. Musik hanya ada di dalam dunia (musik hold, radio lewat dinding, jingle PA yang tipis), terfilter dan bergema, mungkin melambat dengan wow tape.
- **Bed fluorescent:** 120 Hz (atau 100 Hz) + harmonik, komponen band-pass yang berdengung, whine ballast samar, ledakan tabung rusak; di-gate oleh kurva cahaya yang sama dengan gambar; lebih dekat di ruangan kecil.
- **Suara PA:** tenang, korporat, lewat speaker plafon (band-pass ~300–3500 Hz, resonansi cone, saturasi, reverb ruangan), cukup kering supaya tetap jelas. Chime orisinal pendek sebelum pengumuman; setelah lompatan waktu, chime dan suara boleh melayang flat.
- **Operator:** beberapa baris pendek dan pelan dengan bass proximity dan napas; napas yang lajunya mengikuti fear; napas tertahan dan satu hembusan panjang.
- **Foley per material:** langkah karpet (thud rendah + squelch basah) atau decit lantai keras, gemerisik kain, clack camcorder dan motor, servo zoom, tick AF, tink ballast saat flicker, engsel stick-slip, seretan di atas kepala, mesin penjual, pipa.
- **Hening:** nol digital selama satu detik atau lebih (termasuk tail), diberi caption `[SILENCE]`, adalah alat terkuat. Paling banyak scare lembut: semua menyala kembali sekaligus saat suara kembali.
- **Drone** (pilihan): band brown-noise rendah dengan sine berdenyut yang naik pelan; room tone itu sendiri yang pitch-shift; atau tidak ada.
- **Mix:** bed dan musik di dalam dunia ≈ −8 dB di bawah suara. −14 LUFS; tanpa grain tambahan (noise-nya ada di gambar).

## Gerakan khas (native moves)

- **Autofocus / auto-exposure hunting.** Sesuatu hanya ada saat fokus benar. Cocok untuk: hewan hilang di lantai hotel; sosok di stadion kosong; bentuk di ujung koridor rumah sakit.
- **Kerusakan tracking tape.** Tear adalah cut yang dibuat semesta; framing sama setelahnya, tapi jam melompat, baterai terkuras, lampu mati.
- **OSD adalah plot.** REC, baterai, kode tanggal dan waktu adalah bukti. Cocok untuk: alibi; hitung mundur; inspeksi bertanggal.
- **Aturan sebagai teks dalam frame.** Pemberitahuan dan pengumuman PA mulai biasa, melenceng, saling bertentangan, dan akhirnya berbicara ke penonton.
- **Kekosongan dan pengulangan.** Pemberitahuan yang sama di tempat berbeda; ruangan yang sama dengan satu detail berubah; koridor ke dalam fog.
- **Hal yang hampir manusia.** Siluet jauh yang salah 15–40% (kepala kecil, leher panjang, bahu sempit tinggi, lengan panjang), digambar sebagai kurva organik di billboard, bergerak lambat.

## Jebakan (pitfalls)

- Adegan yang sepenuhnya terang terbaca sebagai koridor rumah sakit → partisi dengan celah; area jauh jadi gelap.
- Cahaya bocor lewat dinding (tanpa oklusi) → zona mati butuh semua lampu dalam ~±5 m mati, dan ruang di belakangnya redup.
- Background tampil sebagai persegi terang di ujung koridor → background = fog × ~0,15.
- Fog seragam mengangkat siluet jadi abu-abu → fog mengikuti cahaya lokal.
- Wobble garis memiringkan teks; menunduk membuat italic → wobble ≤ 0,25 px; turunkan kamera.
- Sosok yang dibangun dari primitif terbaca sebagai mainan → siluet organik; hanya tunjukkan ujung sepatu.
- Merah murni tidak pernah bloom pada emissive rendah → dorong jauh lebih tinggi.

## Beda dengan gaya yang sudah dipakai (Bayang Malam)

| Aspek | Liminal Found Footage | Bayang Malam (horor) |
|---|---|---|
| Sudut pandang | First-person camcorder, POV berjalan | Third-person, adegan di-stage |
| Format | 4:3 pillarbox, VHS 1990-an, OSD | 9:16 penuh, bersih, serif |
| Ruang | Interior kosong tak berujung, fluorescent | Desa Jawa, rumah panggung, lampu minyak |
| Ketakutan | Kekosongan + pengulangan + **aturan** | Satu twist + dialog dingin |
| Monster | Tidak ada; kehadiran hanya siluet jauh 15–40% "salah" | Siluet hitam tanpa wajah |
| Suara | Tanpa score; dengung fluorescent + PA + hening | Narasi + hening |
| Teks | Caption CEA-608 + **aturan di dinding sebagai gambar** | Subtitle serif + dialog emas |
| Pacing | Satu take kontinu, jalan lambat | 8 adegan, pacing lambat |

**Ini horor tingkat atas karena:** ia tidak mengandalkan monster atau jump scare — ia membuat penonton takut pada hal yang *biasa* (kantor, koridor, aturan). Aturan yang makin lama makin salah adalah mesin cerita yang sangat kuat dan belum dipakai. OSD (REC/baterai/jam) sebagai alat plot juga baru.

## Aturan yang bisa dipakai ulang (untuk engine pengguna)

- **Satu hue sakit dominan** (mustard/hijau institusional/biru rumah sakit) + **tepat satu warna jenuh** sebagai sinyal (merah alarm / hijau darurat / amber) — hanya warna jenuh itu yang boleh bloom/bersinar.
- **Aturan sebagai teks dalam frame:** tulis aturan di dinding/kertas dalam adegan (bukan sebagai subtitle); mulai biasa, lalu melenceng, saling bertentangan, akhirnya berbicara ke penonton. Tahan ≥ 3–4 dtk, terbaca penuh.
- **Satu take kontinu:** hindari cut; transisi hanya lewat "kerusakan tape" (tear/glitch) — di engine canvas bisa berupa frame glitch + lompatan waktu.
- **Handheld:** head bob + sway + roll kecil + napas ~0,27 Hz; amplitudo tremor mengikuti kurva fear; saat menahan napas, bekukan semua gerakan kamera.
- **Autofocus hunting:** blur → lock → slip → lock, dengan overshoot; lampu berkedip = blackout ~0,1 dtk, auto-exposure menyusul dengan lag ~0,45 dtk.
- **Hening digital total** (nol, termasuk tail) selama ≥ 1 dtk, diberi caption `[SILENCE]` — alat terkuat; scare maksimal = semua menyala kembali sekaligus.
- **Kehadiran:** siluet jauh, kecil, di wilayah lampu mati, "salah" 15–40% (kepala kecil, leher panjang, bahu sempit, lengan panjang); bergerak lambat; jangan pernah close-up.
- **OSD:** REC + baterai + jam/tanggal di sudut, font bitmap dengan outline hitam; jadikan plot (baterai menipis = hitung mundur; jam melompat = waktu terhapus).
- **VHS pass (di post):** jitter garis ≤ 0,25 px, tracking tear, barrel + vignette (bukan pada OSD), blur luma + edge ringing, chroma terseret ke kanan, black terangkat, noise 30 fps. Tanpa scanline.

## Cocok untuk video Shorts

- **Serial horor level berikutnya** setelah seri Bayang Malam — format "rekaman ditemukan" dari tempat Indonesia yang familiar-tapi-salah (kantor kosong, koridor sekolah, mal tutup, parkiran, rumah sakit). Sangat kuat untuk Shorts karena formatnya *langsung dikenali* penonton.
- **Video "aturan"** — mis. "Peraturan Shift Malam" di mana tiap aturan makin aneh; ini format yang viral di komunitas horor.
- **Twist baru untuk seri yang ada:** satu episode Bayang Malam difilmkan sebagai found footage (POV Bagas merekam lorong bambu dengan HP, OSD HP sebagai plot).

---

# ★ No. 7 — Paper Pop-up Book (PAPER POPUP)

- **Slug:** `paper-popup` · **Stasiun:** 13 3D & Miniature (No. 78) · **Demo:** *Pip's Paper Adventure* (2:13) — buku pop-up terbuka di atas meja; sprite bernama Pip berpetualang melewati dunia-dunia kertas dan melompat keluar ke dunia kita.
- **File:** `~/lemo-opuscar/styles/paper-popup/STYLE.md`

## Apa itu

**Dua dunia dalam satu frame.** **Dunia nyata** pada skala manusia: permukaan fotoreal yang diterangi HDRI, beberapa objek nyata, lensa makro (fokus dangkal, cahaya praktis hangat, bayangan kontak lembut). **Dunia kertas:** buku hardcover di ruangan itu; saat terbuka, satu board berdiri sebagai **backdrop** dan halaman bawah adalah tanah. Setiap set piece adalah **kartu kertas datar** yang berbaring di halaman dan **melompat naik** di sekitar tepi bawahnya. Karakter juga kertas potong: beberapa sentimeter, datar, dengan **border putih pudar tebal, tepi karton abu-abu, dan grain**.

Yang menjualnya adalah **ketidakcocokan skala dan material**: kartun kertas datar yang jenuh dan ber-outline di bawah cahaya nyata, melempar bayangan berbentuk potongan dan menjadi lembut dalam blur lensa nyata. Pertahankan grafis kertas; biarkan cahaya dan lensa membuatnya nyata.

**Bukan:** film siluet papercut (tanpa renda satu warna, tanpa backlight), bukan kartun 3D (tidak ada yang dimodel bulat), bukan claymation (engsel kertas, lipatan, lengkung, dan geser; tidak pernah squish).

## Bahasa visual & material

- **Unit nyata** (meter): halaman 0,3–0,5 m lebar, aktor 3–5 cm, near plane beberapa mm, supaya HDRI, bayangan, dan depth of field berperilaku seperti macro shot sungguhan.
- **Finishing kertas potong:** seni Canvas2D dengan outline tinta gelap; siluetnya di-dilate (digambar di banyak sudut pada beberapa cincin, diwarnai ulang `source-in`) menjadi tepi karton abu-abu yang di-offset sedikit ke bawah (ketebalan) dan border putih pudar lebar; grain kertas yang sama di atasnya (`source-atop`).
- **Gambar:** satu tinta coklat gelap (bukan hitam), outline tebal + garis detail lebih tipis, round joins; shading = satu **crescent** keras (isi dengan shade, isi ulang digeser dengan base); bentuk goyang (noise harmonik rendah), tidak pernah geometri sempurna; wajah sederhana.
- **Potongan pop-up:** bidang dengan seni di depan dan kertas polos di belakang (alpha sama); `alphaTest` + `alphaToCoverage`; material depth kustom dengan alpha map supaya **bayangan adalah siluet potongan**. Apa pun yang "3D" adalah beberapa kartu datar (lapisan depan/belakang, segitiga yang berengsel pada keel).
- **Buku** dimodelkan: sampul kain dengan judul foil (roughness/metalness map), blok halaman dengan garis tepi, daun yang melengkung.
- **Dunia nyata:** environment HDRI dan background yang diblur lembut, kayu atau kain nyata, beberapa properti CC0. **Tone mapping netral** (ACES menggeser warna kertas).
- **Depth of field dengan tangan:** CoC = aperture × (1/focus − 1/z), spiral gather yang menjaga sampel jauh dari foreground tajam (bokeh bawaan terlihat palsu pada skala ini); lalu bloom ringan, vignette, kehangatan.

## Logika warna

- Warna buku anak yang jenuh, **tidak pernah neon**; dunia nyata tetap natural dan sedikit hangat supaya kertas pop terhadapnya.
- **Satu keluarga hue dominan per spread**, sehingga pergantian halaman juga pergantian warna; beberapa aksen (merah, kuning, emas) berulang lintas spread untuk menjahit buku.
- Tinta coklat gelap, border putih pudar, belakang kartu kertas polos.
- Halaman yang belum selesai atau "di luar cerita" kehilangan warna: grafit di atas krem. Malam adalah perubahan seni kertas; lampu nyata tetap hangat.
- Contoh keluarga spread: padang hijau di bawah langit biru; pasar pink-dan-lilac dengan aksen mint; gurun ochre dengan oasis turquoise.

## Tipografi & subtitle

- Wajah OFL membulat: sans membulat untuk subtitle, bubble, tanda (mis. Fredoka); display chunky untuk sampul, banner, kata aksi (mis. Lilita One); serif storybook untuk tagline (mis. IM Fell English).
- **Subtitle narasi:** tengah bawah, ~40 px, krem dengan outline coklat gelap tebal dan bayangan lembut, bahasa kedua lebih kecil di bawah. Tahan ≥ max(1,8 dtk, bicara + 0,6 dtk).
- **Speech bubble** hidup di dunia kertas: kartu putih, outline tinta, ekor yang diproyeksikan tiap frame ke pembicara; muncul dengan overshoot, mengetik dengan blip.
- **Judul adalah objek kertas:** tanda karton yang jatuh pada tali dan berayun; sampul itu sendiri adalah judul film. Kata aksi (display miring, gradien, stroke ganda, sinar) secukupnya, seperti rating game.
- Subset font Cina ke karakter yang dipakai; re-subset setelah setiap perubahan teks.

## Kualitas gerak

- On ones (60 fps cocok untuk kamera makro yang halus), semua fungsi murni dari `t`. Kertas bergerak kaku; kehidupan datang dari easing: overshoot `back()` untuk pop-up, pegas untuk benda di tali, squash and stretch pada karakter.
- **Pop-up naik dari belakang ke depan** (delay bertambah dengan jarak dari pembaca), potongan jauh berbaring ke belakang, yang dekat melipat ke depan menghadap ke bawah; mereka melipat ke bawah dalam urutan yang sama.
- Tanaman dan properti ringan bergoyang beberapa per seratus radian di sekitar alasnya.
- **Karakter adalah kartu datar yang digambar ulang per pose terkuantisasi** (fase jalan, lengan, mata, mulut, tatapan, kedip); fase jalan mengikuti jarak yang ditempuh, supaya kaki tidak meluncur.
- **Berbalik = flip `scale.x`** antara gambar depan dan belakang; jangan pernah `rotation.y`. Lompatan: busur parabola, squash di kedua ujung, puff kertas saat mendarat.
- **Pergantian halaman:** strip banyak segmen yang lengkungannya diintegrasikan sepanjang panjangnya, sehingga melengkung seperti kertas.
- Tidak pernah bergerak: ruangan.

## Tata bahasa kamera

Satu kamera makro virtual (posisi / target / fov / aperture / fokus, interpolasi monotone-cubic); daftar key baru = hard cut.

| Gerakan | Artinya | Dipakai untuk |
|---|---|---|
| Track makro eye-level, fokus dangkal | berada di dalam cerita pada ukuran aktor | jalan; percakapan; kejar-kejaran |
| Tarik ke atas ke tampilan 3/4 spread | mekanisme, peta | pergantian halaman; setting baru; rencana |
| Dolly turun dari ketinggian manusia | memasuki skala buku | kedatangan; zoom ke satu bagian sistem |
| Push-in pada wajah | perasaan | harapan; ketakutan; keputusan |
| Reverse shot dari dalam buku ke ruangan blur | dunia di luar halaman itu besar | rasa ingin tahu; ancaman luar; pembaca menonton |
| Rack focus kertas ↔ objek nyata | kertas dan kenyataan bersentuhan | sebab dan akibat; produk nyata dalam cerita kertas |
| Top-down di atas spread terbuka | board game, diagram | rute; dua sisi gutter dibandingkan |
| Frame terkunci pada pull-tab | triknya adalah peristiwa | sebelum/sesudah; hitungan |
| Crane naik meninggalkan buku yang kecil | skala, jarak | aftermath; ringkasan; waktu berlalu |

Aktor dalam fokus, objek ruangan sebagai foreground/background lembut; jauhkan pop-up dekat dari jalur lensa. Transisi: pergantian halaman, buku menutup dan membuka kembali, hard cut pada suara kertas; jangan pernah video dissolve di dalam buku.

## Palet suara

- **Foley kertas adalah ciri khas:** swish halaman, thump karton, snap pop-up (sweep sine pendek + crinkle), lipat dan crease, slide pull-tab, langkah kaki sebagai tap kecil dengan crinkle, flap slat, tink tali jatuh; creak tulang buku dan thump menutup. Semua bisa disintesis dari daftar event halaman.
- **Suara karakter sebagai blip ketikan:** satu waveform dan rentang pitch per karakter, satu blip tiap dua huruf.
- **Narasi:** satu storyteller hangat, kalimat buku gambar; pelafalan dijaga terpisah dari teks yang ditampilkan.
- **Musik:** whimsical, akustik atau seperti mainan: music box, pizzicato strings, klarinet, glockenspiel, ukulele, toy piano, brush. Pilihan: cue lebih hangat untuk apa pun di ruangan nyata; edit internal track library yang sejajar bar supaya endingnya mendarat pada event gambar; klik pull-tab yang mengatur pulsa cue.
- **Ambience:** room tone dan jam untuk ruangan; satu bed per spread untuk dunia kertas.
- **Hening** = buku diam dengan hanya room tone; sebelum giliran yang penting, atau keraguan.
- **Mix:** suara di-high-pass, dikompres, jauh di atas musik; musik di-duck di bawah bicara dengan release halus; batasi SFX per channel; −14 LUFS.

## Gerakan khas (native moves)

- **Buku terbuka:** creak, board berayun naik, dunia muncul dari belakang ke depan. Cocok untuk: peluncuran proyek; hari pertama sekolah; buku resep.
- **Pergantian halaman = pergantian adegan:** potongan lama melipat ke bawah saat yang baru muncul. Cocok untuk: tahap proses; musim pertanian; bab biografi.
- **Mekanisme pull-tab:** slat yang membalik, matahari pada tongkat, strip geser, pintu berengsel, potongan pada tali. Cocok untuk: prakiraan; cara lama/cara baru; kunci yang membuka.
- **Kertas sebagai karakter:** diremas, dihaluskan, dilipat ulang, disobek, ditempel. Cocok untuk: kesalahan yang jadi pelajaran; daur ulang; draft yang ditolak jadi desain.
- **Tepi halaman:** menyeberang antara kertas dan ruangan, ke arah mana pun. Cocok untuk: karakter melangkah ke ponsel di meja; objek nyata masuk cerita; gambar yang jadi nyata.
- **Objek nyata ikut bermain:** lampu sebagai matahari, mug sebagai menara. Cocok untuk: produk di rumah; kehadiran pembaca; waktu jam nyata.
- **Bubble ketikan dan rating.** Cocok untuk: tutorial; kuis; kemenangan kecil.

## Jebakan (pitfalls)

- `rotation.y` menunjukkan kartu edge-on, lalu punggung kosongnya → flip `scale.x`. Scale negatif juga menukar material depan/belakang → gambar properti yang dicerminkan sebagai gantinya.
- Wadah satu bidang menyembunyikan isinya → kartu belakang + kartu depan, isi di antaranya.
- Pop-up foreground dekat lensa memenuhi frame dengan blur → pindahkan atau tutup aperture.
- Bayangan persegi membunuh ilusi → material depth alpha-mapped pada tiap kartu; bias bayangan ketat dan shadow map besar melawan acne pada kartu tipis.
- Halaman yang berbelok jadi hitam menghadap jauh dari lampu → emissive map = colour map.
- ACES menggeser warna kertas → Neutral.
- Menggambar ulang kanvas karakter tiap frame → gambar ulang hanya saat pose berubah.

## Beda dengan gaya yang sudah dipakai

| Aspek | Paper Pop-up Book | Kacaurus (kartun) | Bayang Malam (horor) |
|---|---|---|---|
| Dimensi | 2 dunia: meja nyata (3D) + kertas datar | Semua 3D prosedural | 2D flat penuh |
| Material | Kertas: border putih, tepi karton, grain | Plastik/kayu 3D, shading halus | Flat gelap, tanpa tekstur |
| Kamera | Makro, fokus dangkal, DOF buatan tangan | Dekat, eye-level | Wide diam, vignette |
| Transisi | Pergantian halaman | Hard cut | Hold / fade |
| Suara | Foley kertas = ciri khas | SFX + musik | Narasi + hening |

**Yang bisa dicuri untuk video Shorts:** ide "dua dunia dalam satu frame" (dunia nyata + dunia cerita), pergantian halaman sebagai transisi adegan, border putih tebal pada karakter kertas (membuat karakter "pop" dari background — teknik yang sama bisa dipakai untuk stiker/kartu di video lain), dan foley kertas sebagai SFX yang khas.

## Aturan yang bisa dipakai ulang (untuk engine pengguna)

- Karakter kertas: outline tinta coklat gelap (bukan hitam), border putih pudar tebal, tepi karton abu-abu offset sedikit ke bawah, grain kertas di atas. Bentuk goyang (noise harmonik rendah), bukan geometri sempurna.
- Pop-up naik **dari belakang ke depan** (delay ∝ jarak dari pembaca); melipat ke bawah dalam urutan yang sama. Overshoot `back()` untuk pop-up, pegas untuk benda di tali.
- Berbalik = flip `scale.x` (jangan pernah `rotation.y`); lompat = busur parabola + squash di kedua ujung + puff saat mendarat.
- **Satu keluarga hue dominan per spread/adegan**; pergantian halaman/adegan = pergantian warna. Aksen (merah/kuning/emas) berulang untuk menjahit cerita.
- Kamera makro: fokus dangkal (DOF buatan tangan), aktor dalam fokus, ruangan sebagai foreground/background lembut. Transisi: pergantian halaman / buku menutup-membuka / hard cut pada suara kertas — jangan dissolve.
- Bayangan harus **siluet potongan** (alpha-mapped depth material), bukan persegi.
- Foley kertas (swish, thump, snap, crease) sebagai SFX khas; narasi storyteller hangat.

## Cocok untuk video Shorts

- **Serial anak / cerita buku** — format "buku cerita yang hidup" sangat kuat untuk Shorts: tiap spread = satu adegan 8–10 detik.
- **Video affiliate produk** — produk nyata di meja (dunia nyata) + dunia kertas yang menjelaskan cara pakainya (rack focus kertas ↔ objek nyata = transisi sebab-akibat).
- **Video horor ringan** — buku cerita horor yang halamannya berbalik sendiri (gabung dengan aturan backrooms: buku sebagai "aturan").

---

# ★ No. 8 — Tilt-Shift Miniature (ANIMASI 3D)

- **Slug:** `tilt-shift` · **Stasiun:** 13 3D & Miniature (No. 80) · **Demo:** *Toy Town Rush Hour* (0:38) — jam sibuk pagi di kota yang terlihat seperti model: lalu lintas, kereta, dan orang-orang kecil.
- **File:** `~/lemo-opuscar/styles/tilt-shift/STYLE.md`

## Apa itu

Tempat yang terlihat nyata difoto dari **jauh di atas dengan lensa miring dan kamera time-lapse**, sehingga seluruh dunia terbaca sebagai **model meja**. Yang membuat triknya bekerja: lensa tilt-shift (hanya strip horizontal tipis yang tajam, atas dan bawah meleleh jadi blur), **warna jenuh dan cerah** (cat model-railway), dan **time-lapse** (kendaraan dan orang bergerak dalam langkah cepat dan bergetar seperti mainan wind-up).

**Bukan:** render mainan atau tanah liat (dunianya fotoreal, hanya lensa dan jam yang membuatnya kecil), bukan tampilan top-down game (tanpa UI, tanpa shading datar bersih), bukan footage drone (pita, saturasi, dan stutter adalah wajib).

## Bahasa visual & material

- **Vantage:** selalu tinggi. Tampilan oblique sekitar 45–55° pitch dari 100–200 m dengan lensa cukup panjang (~27–30° FOV vertikal); top-down lurus untuk tampilan paling "board game". Tilt-shift nyata tidak pernah diambil dari level jalan, kecuali untuk momen intim yang disengaja: close-up medium sungguhan pada ketinggian aktor, objek foreground blur membingkai aktor tajam yang mengisi ~1/4–1/3 tinggi frame (lensa panjang dari atas membuat mereka jadi titik).
- **Pita blur** (`demo/post.js`): depth of field fisik dicampur pita screen-space. CoC dalam piksel = `mix(aper·(1/focus − 1/z), sign(dy)·amp·(max(0,|dy|−w)/0.5)^1.2, mix)`, di-clamp (~30 px). Letakkan pita pada subjek; saat subjek bergerak, proyeksikan ke layar tiap frame dan geser pitanya ke sana. Sempitkan pita untuk keintiman. Gather pada resolusi output setelah render supersample 2×, dengan banyak spiral tap dan rotasi per piksel; sampel jauh tidak boleh bocor ke sampel dekat yang tajam.
- **Grade:** tone mapping netral, boost saturasi kuat, kontras lembut tambahan, highlight sedikit hangat, vignette. Turunkan saturasi di malam hari.
- **Cahaya:** matahari keras dengan bayangan tajam (shadow map besar yang dipasang per shot), fill hemisphere rendah dengan bounce tanah hangat supaya bayangan tetap biru tapi tidak keruh, environment map gradien langit untuk kaca dan cat. **Curangi azimuth matahari per shot:** tiap klip time-lapse adalah shot-nya sendiri, jadi beri front-light pada fasad yang terlihat; satu matahari tetap membuat separuh film backlit dan abu-abu.
- **Detail seperti model** (yang membedakan "miniatur yang difilmkan" dari "CG game"): fasad dengan beberapa tipe jendela, bay 1,6–3 m, reveal gelap, grime world-space, kaca reflektif langit dan dinding yang menggelap ke arah tanah; roof clutter, awning dan tanda; marking dan noda yang aus; kendaraan dengan kaca gelap, bayangan kontak lembut, dan lampu rem; ambient occlusion di atas segalanya.
- **Orang** adalah kapsul warna kecil, seperti figur model-railway. Aktor yang terlihat dekat mendapat tubuh organik dengan material sheen lembut dan dibuat 20–30% lebih besar dari aslinya supaya terbaca.

## Logika warna

- Jenuh, cerah, "model yang baru dicat": tanah bangunan hangat pucat dengan beberapa aksen candy, hijau sangat jenuh, permukaan tanah gelap supaya marking putih dan kendaraan pop.
- Bayangan tetap biru dan bersih, tidak pernah abu-abu. Malam dan fajar adalah satu-satunya kondisi saturasi rendah; fajar harus terbaca sebagai pagi (fill hangat rendah dari sisi matahari terbit, sedikit jendela menyala), bukan tengah malam.
- Subjek yang ingin ditemukan harus menjadi satu-satunya hal jenuh di pita tajam, atau bergerak melawan arus.
- Contoh: pelabuhan Mediterania (whitewash, shutter kobalt, terracotta, air turquoise); desa ski bersalju (putih, hijau pinus, gondola merah, bayangan biru panjang); pasar gurun (pasir, saffron, awning indigo, olive berdebu).

## Tipografi & subtitle

- Subtitle milik signage dunia itu sendiri: panel dalam bahasa grafis tanda tempat itu (rambu jalan, papan platform, pemberitahuan pelabuhan…), font open sign-revival (Overpass, OFL, adalah revival Highway-Gothic), duduk di dalam pita blur bawah. Tahan ≥ max(1,8 dtk, bicara + 0,6 dtk).
- **Jam time-lapse** dengan readout kecepatan (mis. `×24 TIME-LAPSE` / `×1 REAL TIME`, monospace) adalah speedometer penonton untuk trik khasnya; pakai saat perubahan kecepatan membawa makna.
- Judul hidup di dunia: huruf di atap, tanda, atau ladang, ditempatkan di mana tidak ada yang menghalangi, diterangi atau diungkap pada beat.

## Kualitas gerak

- **Stutter time-lapse adalah jiwa style ini.** Dalam fast-forward, seluruh dunia (kendaraan, orang, lampu, matahari) update pada rate rendah dan menahan tiap posisi selama beberapa frame (8 Hz = 3 frame pada 24 fps); pilih rate supaya tiap lompatan mendarat pada grid musik. **Kamera tetap halus di tiap frame.** Melangkah pada rate menengah saat kecepatan moderat; di bawah sekitar ×2 stutter menghilang dan gerakan jadi halus, yang membuat penurunan ke real time terasa menghantam keras.
- Sistem berjalan pada simulasi sederhana yang dihitung sebelumnya per klip (car-following, siklus sinyal, kerumunan berkumpul dan melonjak), dengan offset siklus dipilih supaya perubahan mendarat pada garis bar.
- Aktor hero mendapat timing yang di-art-direct (jalur yang ditulis lewat waktu beat), jangan berharap sim mengenai beat.
- Akting close-up: anticipation squash → stretch → land squash → settle; percobaan gagal sebelum sukses adalah mesin komedi.

## Tata bahasa kamera

| Gerakan | Artinya | Dipakai untuk |
|---|---|---|
| Wide oblique tinggi, slide sangat lambat | seluruh sistem sekilas | membangun tempat; rutinitas; banyak aktor kecil |
| Pita mengikuti satu subjek melintasi wide | "yang ini" | satu komuter; pengiriman; anak hilang |
| Rack pita dari satu subjek ke subjek lain | perhatian berpindah tangan | sebab dan akibat; serah terima; perbandingan |
| Push lambat pada persimpangan, stasiun, atau yard | sistem memanas | jam sibuk; festival bersiap; antrean |
| Top-down lurus, berputar lambat | dunia sebagai papan atau mesin | pola; logistik; koreografi |
| Dive kontinu dari tinggi ke ketinggian aktor dengan speed ramp | satu hal kecil yang penting | twist; lelucon; pertemuan |
| Pita menyempit jadi celah | keintiman | pengakuan; reuni; satu keputusan |
| Naik vertikal dengan ketinggian logaritmik | skala, melepaskan | aftermath; ringkasan; sistem jadi pola |
| Track lateral sepanjang garis (rel, sungai, jalan) | proses berurutan | rantai pasok; parade; balapan |
| Frame terkunci lintas jam | waktu sebagai aktor | konstruksi; hari pasar; pasang surut |

Framing: tetap tinggi; pita tajam membawa subjek; kendaraan dan orang tetap kecil kecuali di close-up. Transisi: cut pada beat, speed ramp, dive dan rise; hindari dissolve yang membongkar lensa palsu.

## Palet suara

- **Ensemble:** perkusi yang di-tune membawa style ini (marimba, glockenspiel, vibraphone, woodblock, kalimba, celesta), berbasis pulsa dan minimalis (tata bahasa Reich: phasing, suara ditambah satu per satu, akor berdenyut), plus string petik atau seksi reed kecil. Bukan piano dan string generik.
- **Teknik (pilihan):** event dunia meng-gate not dari kerangka frasa tetap (kendaraan melewati garis, lampu berubah, kerumunan bergerak masing-masing memicu instrumen), dengan base fill rate supaya frasa tetap terdengar; horn atau bel yang di-tune sebagai akor; tape-stop (varispeed turun, suara keluar) ke hening saat waktu melambat; not tunggal untuk event tunggal dalam istirahat; phasing dua baris identik yang terpisah; versi music-box dari tema untuk skala terkecil.
- **Suara mengikuti kecepatan:** dalam time-lapse, musik dulu dengan hiss "dunia yang dipercepat" granular yang samar, clack dan klik relay. Pada kecepatan nyata dunia tiba-tiba jadi nyata: mesin idle, lalu lintas jauh, burung, suara kecil, langkah kaki. Saat dilepas, mesin meraung dan angin naik.
- **Hening** adalah momen saat real time tiba: potong musik, sisakan satu atau dua suara nyata.
- **Suara:** santai, sedikit baris pendek, musik di-duck ~8 dB. Verifikasi tiap baris dengan whisper; tulis angka sebagai kata dan letakkan digit di field `asr`. Master ke −14 LUFS.

## Gerakan khas (native moves)

- **Penurunan kecepatan (×40 → ×1).** Waktu jatuh ke kecepatan nyata pada satu detail. Cocok untuk: satu pekerja menyelesaikan shift; anak menjatuhkan es krim; lamaran di dermaga ramai.
- **Pita sebagai penunjuk.** Geser atau sempitkan strip tajam untuk mengarahkan mata. Cocok untuk: kurir melewati pasar; satu pemain ski yang salah arah; satu perahu meninggalkan pelabuhan.
- **Sistem dari mata dewa.** Tempat sebagai sequencer atau mesin. Cocok untuk: pelabuhan membongkar kapal; turnaround bandara; panen pertanian.
- **Cahaya long-exposure.** Di senja, lampu meninggalkan jejak yang menggambar dunia. Cocok untuk: feri menyeberangi teluk; pelari dengan headlamp; lentera di sepanjang sungai.
- **Reveal skala.** Naik sampai tempat jadi pola. Cocok untuk: festival dari setup ke kerumunan; sekolah saat istirahat; grid kota di malam hari.
- **Bayangan awan menyapu.** Cuaca melintasi model. Cocok untuk: musim berganti; perubahan mood; siklus berita.

## Jebakan (pitfalls)

- Gedung tinggi + pitch dangkal menyembunyikan tanah → gedung low sampai mid-rise, pitch 45°+.
- Subjek bersembunyi di ngarai atau di belakang fasad → rute-kan di sisi kamera dan biarkan pita mengikutinya.
- Instance cap diam-diam membuang aktor → cull berdasarkan jarak dari kamera (≈ 4× tinggi kamera) dan naikkan cap.
- Kendaraan simulasi berhenti sebelum garis (celah kemacetan) → kurangi di mana cerita butuh kontak.
- Fokus tertinggal satu frame → update aktor sebelum kamera.
- Dive top-down → oblique memutar → putar top-down supaya screen-up-nya cocok dengan shot target.
- Close-up dari atas terlalu jauh → turun rendah dan dekat, near plane kecil untuk objek foreground.
- Adegan backlit dan abu-abu → curangi matahari per shot. Fajar terbaca sebagai tengah malam → fill hangat rendah, sedikit jendela menyala.

## Beda dengan gaya yang sudah dipakai

| Aspek | Tilt-Shift Miniature | Cartoon 3D Short (skill pengguna) | Kacaurus |
|---|---|---|---|
| Kamera | Selalu tinggi (45–55°), pita tajam tipis | Eye-level / dekat, orbit 3D | Dekat, eye-level |
| Dunia | Fotoreal, detail seperti model (fasad, grime, clutter) | Dunia 3D prosedural, stylized | Dunia 3D blocky, hangat |
| Orang | Kapsul warna kecil (figur model-railway) | Karakter 3D full-body detail | Karakter blocky kepala besar |
| Waktu | Time-lapse stutter (8 Hz), speed ramp | Real-time | Real-time |
| Warna | Jenuh cerah, bayangan biru bersih | Palet hangat jenuh | Palet hangat jenuh |

**Yang bisa dicuri untuk video Shorts:** pita tajam (DOF band) sebagai alat pengarahan mata — di engine three.js pengguna ini bisa berupa DOF post + vignette yang mengikuti subjek; stutter time-lapse (dunia update 8 Hz, kamera halus tiap frame) untuk montase "sehari di desa"; speed drop ×40 → ×1 sebagai twist/punchline; dan jam time-lapse (`×24` / `×1`) sebagai HUD.

## Aturan yang bisa dipakai ulang (untuk engine pengguna)

- **Vantage tinggi 45–55° pitch**, FOV vertikal ~27–30°; top-down lurus untuk tampilan "board game". Jangan pernah dari level jalan (kecuali close-up intim yang disengaja).
- **Pita tajam:** hanya strip horizontal tipis yang tajam (CoC di-clamp ~30 px); atas dan bawah blur. Pita mengikuti subjek — proyeksikan subjek ke layar tiap frame dan geser pitanya ke sana. Sempitkan pita untuk keintiman.
- **Grade:** tone mapping netral, boost saturasi kuat, kontras lembut, highlight sedikit hangat, vignette. Bayangan biru bersih, bukan abu-abu.
- **Time-lapse stutter:** dunia update ~8 Hz (tahan tiap posisi ~3 frame @24 fps), **kamera tetap halus tiap frame**. Di bawah ×2 stutter hilang → penurunan ke real time terasa menghantam.
- **Detail seperti model:** fasad dengan beberapa tipe jendela, bay 1,6–3 m, reveal gelap, grime world-space, kaca reflektif langit, roof clutter, awning, marking aus, kendaraan dengan kaca gelap + bayangan kontak lembut + lampu rem, AO di atas segalanya.
- **Orang = kapsul warna kecil**; aktor close-up dibuat 20–30% lebih besar dari aslinya + material sheen lembut.
- **Jam time-lapse** (`×24 TIME-LAPSE` / `×1 REAL TIME`, monospace) sebagai HUD saat kecepatan berubah.
- **Musik:** perkusi tune (marimba/glockenspiel/vibraphone/kalimba) + phasing minimalis; event dunia meng-gate not. Hening = momen real time tiba.
- **Transisi:** cut pada beat, speed ramp, dive/rise; hindari dissolve.

## Cocok untuk video Shorts

- **Video 3D "dunia mini"** — desa/kota miniatur sebagai latar cerita (format yang belum dipakai; sangat kuat secara visual untuk Shorts).
- **Montase time-lapse** — "sehari di desa" / pembangunan / pasar pagi: dunia bergerak cepat bergetar, lalu speed drop ke real time pada satu momen (twist).
- **Video affiliate/penjelas sistem** — tempat sebagai "mesin" (pelabuhan, pasar, dapur) dengan pita yang mengarahkan mata dari satu aktor ke aktor lain.

---

# Ringkasan — 4 Style Lainnya

## No. 1 — Silhouette Rhythm (`silhouette-rhythm`)

- **Stasiun:** 06 Graphic & Type (No. 42) · **Demo:** *Half a Beat* (0:49) — sekawanan flamingo bergerak pada tiap beat, dan satu burung muda selalu setengah beat terlambat; riak yang ditinggalkan yang lain di air mengajarinya beat.
- **Inti:** siluet hitam murni (tanpa detail, gradien, outline, atau bayangan) melawan matahari terbenam yang jenuh; pose mendarat **pada beat** dan menahan di antara beat; pada **beat kunci semuanya membeku** dan hanya langit yang terus bergerak; langit adalah jam (emas → magenta → violet saat matahari tenggelam); air adalah kanvas kedua (refleksi, riak, tetesan back-lit).
- **Warna:** figur #090307 (nyaris hitam dengan jejak violet); matahari #FFF6DC; emas #FFB347; coral #FC4D2B; magenta #E0245C; violet #380A52 → #1A083D. Hanya hue hangat — tanpa hijau, tanpa langit biru, tanpa abu-abu.
- **Gerak:** 30 fps on ones; pose snap ke tempat dalam ~0,13 dtk dengan overshoot kecil (ease-out-back) lalu menahan sampai beat berikutnya; kaki menapak di dunia saat berjalan (two-bone IK), jangan geser figur yang berdiri; freeze menghentikan waktu subjek DAN waktu noise shader bersamaan — hanya fase langit dan ketinggian matahari yang berlanjut; kamera boleh bergerak di dalam momen beku.
- **Kamera:** telephoto (matahari memenuhi setengah frame), track lateral rendah di level air, side view pan lambat, whip pan dengan blur direksional, wide tinggi dengan pull back lambat, medium terkunci, orbit di dalam freeze. Tanpa dissolve, tanpa page turn; transisi = siluet dekat yang berjalan melintasi lensa (black wipe), match cut pada pose yang sama, whip pan, cut langsung ke freeze.
- **Suara:** perkusi kayu/logam yang di-tune (marimba, kalimba, vibraphone, glockenspiel), bass petik, kit kering, clap dan shaker; tiap jenis figur punya satu suara perkusi yang mendarat di tempat gesturnya mendarat; hening = potong musik mati (record stop) sebelum belokan dan klimaks; freeze = satu hit lalu hanya ekor reverb + akor yang ditahan. Mix −14 LUFS.
- **Tipe:** judul sans condensed berat (Anton 120–150 px), baris kecil Barlow Condensed 30–40 px; krem warna matahari (bukan putih murni), rata kiri di sepertiga bawah, tidak pernah di dalam matahari, tidak pernah di tengah; **tipe mendarat pada beat** (satu kata per beat, masing-masing mendarat dengan riak kecil di air di bawahnya).
- **Aturan pakai ulang:** figur = satu bentuk hitam, tanpa detail dalam; selalu ada cahaya di belakangnya (matahari/pita horizon/kilau air); pose snap ~0,13 dtk + hold sampai beat berikutnya; freeze pada beat kunci (langit terus bergerak, kamera boleh orbit); langit berubah warna = waktu berlalu; satu kata per beat untuk judul.
- **Cocok untuk Shorts:** Shorts musikal/ritmis (tarian, olahraga, parade); opening/ending yang kuat (barisan figur melintasi matahari); transisi black wipe. Paling dekat dengan Bayang Malam dalam hal siluet — tapi di sini siluetnya *di atas cahaya*, bukan di dalam kegelapan.

## No. 2 — Color-Coded Mechanism (`precise-mechanism`)

- **Stasiun:** 07 Line Diagrams (No. 48) · **Demo:** *Three Systems Keep the Time* (0:52) — jam tanpa baterai dibelah: tiga sistemnya diwarnai satu per satu, kereta berpacu saat escapement dicabut, dan satu tick yang diperlambat melepaskan semuanya.
- **Inti:** mekanisme nyata yang dibangun di 3D dan diwarnai seperti plat anatomi — tanah pucat, **satu warna flat per subsistem**, bagian yang dijelaskan dalam satu aksen. Mesin berjalan dengan jujur (rasio benar, laju benar, fisika benar), dan kamera membelahnya, meledakkannya per sistem, dan mengikuti gaya melaluinya.
- **Warna:** tanah `#F3F0EA`, netral `#DDD8CF`, tinta `#25282D`; tiga hue sistem (peran tetap): **kuning hangat = sumber energi** `#E6B94F`, **hijau-abu = transmisi** `#79B09F`, **violet-abu = kontrol/pengukuran** `#8A97D4`; **satu aksen** (merah-oranye jenuh `#E8472A`) hanya untuk bagian protagonis pada momennya. Cel lembut: muka terang = warna flat, muka bayangan × 0,80 dan sedikit dingin; outline warna bagian itu sendiri (bukan hitam); tanpa refleksi, tanpa bayangan antar bagian.
- **Gerak:** 24 fps on ones, kamera halus; semua gerakan didorong satu master clock (kurva kecepatan halus — real time, pecahan, slow motion dalam, berhenti); rasio eksak (roda berputar lewat jumlah gigi; meshing tetap meshing); gerak bertahap (escapement, ratchet) maju di dalam jendela impuls pendek; benda muncul lewat dye/cut/lift/draw-on, bukan fade-in.
- **Kamera:** pull-back cepat dari detail ke keseluruhan objek; orbit lambat; crane turun melalui potongan; tracking rendah menyapu bagian (mengikuti gaya); overhead terkunci; tampilan samping stack yang meledak; push-in ke titik kontak pada kecepatan lambat; pull-out besar ke keseluruhan objek dengan potongan tetap terbuka.
- **Gerakan khas:** dye per sistem (mesin abu-abu mengambil warnanya sesuai urutan aliran energi); section dengan hatching (irisan memotong housing, muka potong menetas di world space); explode per sistem + lepas satu lapis (menunjukkan apa yang dilakukannya); ikuti gaya (tracking rendah dari sumber ke sink selagi dye berjalan); slow motion sejati dari satu kontak; parameter drag (kontrol mengubah satu input, readout dihitung ulang dari model).
- **Tipe:** grotesk netral untuk judul/label (Inter 600–650, tracking ketat); monospace caps tracking lebar untuk baris figur dan unit (IBM Plex Mono); **hanya tiga level** (primer: headline 60–64 px / label bagian; sekunder: yang sudah dijelaskan, abu-abu; tersier: baris figur 13 px mono). Label tumbuh dari bagian (leader dari titik, dot warna sistem, teks slide-in, re-project tiap frame). Subtitle: kiri bawah, tanpa plate.
- **Suara:** foley dari mekanisme (tick logam dari tiga micro-click, swish metal tipis untuk section cut, clack kuningan untuk bagian yang mendarat, buzz gear yang mengikuti kurva kecepatan); perkusi petik (harpa, marimba, glockenspiel, vibraphone, cello pizzicato); beat nyata mekanisme duduk di grid musik; hening sebelum event mekanis kunci.
- **Aturan pakai ulang:** warna = struktur (satu warna per sistem, peran tetap lintas mesin); outline warna bagian sendiri × 0,52 + 28% tinta (bukan hitam); section cut dengan hatching 45° di world space (bukan screen space, supaya tidak "berenang"); dye sebagai front sferis yang menyebar dari titik masuk energi (bukan crossfade global); satu label primer dalam satu waktu, sisanya abu-abu atau hilang; rasio/angka dihitung dari model, bukan karangan.
- **Cocok untuk Shorts:** video penjelas cara kerja (jam, mesin, alat) — format "cara kerja X" yang kuat untuk Shorts edukasi; video affiliate yang membedah produk (explode per sistem = cara elegan menunjukkan isi produk); teardown jam/mesin dengan slow motion satu kontak sebagai klimaks.

## No. 3 — Line-Art Cutaway (`hardcore-info`)

- **Stasiun:** 07 Line Diagrams (No. 47) · **Demo:** *Where Is Your Phone's Antenna?* (0:52) — ponsel kehilangan sinyal saat dipegang di sudut; dibongkar, rangka logamnya ternyata antena, dipotong jadi bagian-bagian yang bisa dijembatani tangan.
- **Inti:** objek ukuran nyata, dimodelkan dalam 3D dan **ditelusur live menjadi gambar garis tinta hitam di atas kertas putih hangat**: berputar, terurai, dipotong, dan diterbangi masuk, sementara leader bernomor, garis dimensi, dan hatching section tetap menempel pada bagiannya. **Satu warna aksen** milik satu jalur yang dijelaskan film (sinyal, arus, aliran udara).
- **Material:** render dua pass per frame (grey value + normal/depth linear) lalu shader full-screen menelusur tepi pada 2× resolusi: siluet ~2,7 px tinta #141414; oklusi ~1,7 px (Laplacian 1/z); crease/bagian kecil ~1 px grafit lebih ringan. Lebar garis dalam piksel layar, tidak pernah scale dengan kamera. 8 jitter sub-piksel rotated-grid per frame (akumulasi, shutter ~0,12 frame) menghilangkan crawling/flicker. Nilai: permukaan abu-abu terang (#FBFBF9–#DCDCD8), bagian padat (baterai, chip) abu-abu gelap, satu directional lembut saja. Section: clipping plane memotong model, back face menampilkan hatching 45°.
- **Warna:** kertas putih hangat #F6F5F0 dengan grid 40 px pada ~4% tinta + cross kecil tiap 200 px; tinta #141414; grafit #5A5955; abu-abu bagian #FBFBF9/#EDEDEA/#DCDCD8/#BCBCB8/#4A4A49; **satu aksen** #FF4D1A hanya untuk jalur yang dijelaskan (trace, kabel, klip, bagian akhir, leader, badge, gelombang, satu kata kunci di judul). Jangan pernah warnai background/panel/dekorasi.
- **Gerak:** 24 fps on ones, deterministik; kamera dan bagian bergerak halus, tidak ada boiling. Explosion: lapis terangkat satu per satu pada beat, start cepat + settle panjang dengan overshoot kecil (~2,5%); guide assembly (garis putus-putus abu-abu) tumbuh saat terangkat. Aksen berjalan sepanjang jalur dengan kecepatan tetap, lalu membanjiri bagian akhir dari titik feed-nya; mematikannya mengurasnya kembali dengan cara yang sama. Label dan garis dimensi menggambar masuk selama 0,3–0,6 dtk; garis dimensi tumbuh dari tengah, lalu arrowhead mendarat, lalu angka.
- **Kamera:** section sweep reveal; push lambat ke detail; orbit di bawah/sekeliling; tip-over + crane naik saat lapis terangkat; tracking kepala aksen; dive ke celah sampai material memenuhi frame; top-down terkunci dengan inset magnifier; pull back dengan orbit lambat. Take panjang adalah default; cut yang dibutuhkan terjadi **lewat bentuk** (dorong ke bagian sampai materialnya memenuhi frame, lalu buka lingkaran di titik yang sama di shot berikutnya).
- **Tipe:** grotesque teknis untuk nama/judul (IBM Plex Sans SemiBold, nama uppercase tracking +1,4 px) + monospace untuk spek/unit/footnote (IBM Plex Mono); judul 54–64 px dengan satu kata aksen; nama bagian 21 px; baris spek 15 px mono; footnote 12 px mono. Label: dot anchor → leader lurus → nama → maksimal satu baris spek mono; teks hanya menulis kiri-ke-kanan dan menghapus kiri-ke-kanan seperti plotter (tanpa fade/bounce/shadow). Subtitle: kiri bawah, satu baris Cina + satu baris Inggris, di atas plate warna kertas dengan rule tinta tipis di kiri; tahan ≥ max(1,8 dtk, bicara + 0,6 dtk).
- **Suara:** mallets dan plucks yang di-tune (vibraphone, glockenspiel, harpa, pizzicato/jazz bass) + "plotter tick" enam belas not yang sangat pelan; foley dari event gambar (noise band sempit menyapu dengan bidang section, tick ringan saat teks menulis, ratchet saat penggaris memanjang, whoosh lembut saat lapis terangkat, klik metal + knock rendah saat duduk, nada tipis naik mengikuti aksen). Dua near-silence per film (hanya bowed pad atau room tone) sebelum belokan dan sebelum solusi.
- **Gerakan khas:** section sweep; lift on the beat; satu jalur warna (denyut di sumber → aksen berjalan di rute nyata → membanjiri akhir); dive melalui celah; magnifier cross-section (inset lingkaran me-render ulang model dari kamera baru dengan potongan, dihubungkan garis putus-putus); ruler pada skala model (pengukuran digambar sebagai penggaris dalam milimeter model di samping bagian); title block (title block gambar teknik yang digaris sel demi sel).
- **Aturan pakai ulang:** tiga tier lebar garis (siluet paling tebal, oklusi sedang, crease tipis grafit) + tier keempat yang lebih ringan untuk tangan/alat; satu aksen = satu jalur (cek tiap frame: tidak ada aksen di luar jalur); label menempel pada bagian lewat leader dan pergi sebelum kamera pergi; section hatching dihitung di world space; transisi lewat bentuk (dive ke material → buka lingkaran), bukan fade/wipe.
- **Cocok untuk Shorts:** video penjelas teknis yang padat dan cepat ("kenapa X begini" — format knowledge-channel yang terbukti viral); membedah produk/gadget (ponsel, jam, alat) dengan jalur sinyal sebagai benang merah; video affiliate yang menunjukkan isi produk secara teknis.

## No. 5 — Microgame Frenzy (`microgame`)

- **Stasiun:** 09 Games (No. 58) · **Demo:** *Five-Second Astronaut* (1:00) — kadet ceroboh bertahan di boot camp lima detik, makin cepat dan makin cepat, sampai boss: mendarat di rumah.
- **Inti:** film party-game rapid-fire — **satu kata perintah, beberapa detik, satu aksi**. Tiap microgame digambar dalam **medium seni yang sama sekali berbeda** (krayon, ink wash, terminal, risograph, pixel, blueprint, Swiss type, clay, cut paper, woodcut…); sentakan tiap pergantian adalah lelucon sekaligus beat. **Satu tampilan home tetap** menyatukan film: panggung pertunjukan dengan host, penghitung nyawa, dan badge stage, yang jadi tempat kembali di antara game. **Terus berakselerasi:** tiap beberapa game, tempo, panjang game, dwell, command hold, dan frame rate karakter naik bersama.
- **Material:** home stage = flat toon, outline nyaris hitam tebal (~7 px), fill flat, **satu bayangan bermata keras** (isi warna shade, clip ke bentuk, isi ulang digeser ke kiri-atas). Tiap medium adalah gambar ulang yang disederhanakan (100–200 baris kode) dengan satu trik channel: media gambar menyimpan pressure/wetness di channel (krayon: alpha = pressure vs tooth kertas; tinta: channel tinta basah/kering); media cetak menyimpan densitas plate (riso: satu channel per plate, overprint aditif, halftone, misregistrasi); media layar adalah buffer low-res yang di-scale up (pixel: buffer terindeks, auto outline, dither; terminal: glyph art buatan tangan, shader fosfor); media teknis adalah sistem garis (blueprint: bobot garis dan dimensi; Swiss: grid ketat, satu sans, satu warna sinyal). Hero digambar ulang di tiap medium tapi **dua-tiga tanda siluet yang sama selalu bertahan** (bentuk topi, satu dot warna, angka di dada).
- **Warna:** home stage = palet pesta jenuh (tanah gelap di belakang sunburst berputar, dua-tiga aksen keras, warna sukses dan warna gagal tetap yang hanya dipakai stamp dan papan nyawa). Tiap medium membawa paletnya sendiri dari tradisinya (warna wax, satu tinta + vermilion, fosfor amber, tiga plate riso, palet pixel terbatas, putih-di-biru, hitam-putih-merah). Jangan pernah tint medium dengan palet home. Satu aksen mengikuti hero lintas media (dot vermilion di tinta, glyph inverse di terminal, lingkaran merah sinyal di Swiss type).
- **Tipe:** kata perintah adalah subtitle — display face berat (Titan One), putih dengan outline tinta tebal, drop berwarna, dan burst di belakangnya, miring beberapa derajat. Slam masuk selama ~3 frame (overshoot → settle), menahan, lalu **menyusut ke tag sudut sebelum aksi pertama**, supaya hasil tidak pernah tertutup. Baris lain: kartu bulat palet home, wajah bulat (Lilita One ~50 px), ikon pembicara kecil; di atas timer dalam game. Di dalam game, teks memakai tipografi medium itu sendiri.
- **Gerak:** frame rate adalah bagian dari tangga — karakter melangkah on twos atau 8 fps di awal, lebih cepat belakangan, on ones di klimaks; gerakan kamera, transisi, dan percikan timer selalu on ones. **Lima hal berakselerasi bersama** di tiap speed-up: tempo, panjang game, stage dwell, command hold, frame rate karakter. Timer terlihat dan pada beat (mis. sumbu dengan satu knot per beat, percikan melewati tiap knot tepat pada beat-nya); membeku dalam replay. Transisi terpadu lewat frame-dalam-frame: dorong ke layar untuk mulai game (~0,25 dtk), susutkan game kembali ke dalamnya untuk kembali (~0,33 dtk) dengan stamp ✓/✗. Tanpa fade, tanpa frame kosong. Kegagalan diperankan (aksi overshoot, splat, bonk, atau terguling); replay instan untuk kegagalan yang harus dipahami (beku, setengah kecepatan, push-in, letterbox, caption dalam tipe medium).
- **Kamera:** mulai di dalam game dengan perintah yang sudah slam; tarik keluar dari layar game; frame frontal home terkunci; slot reels (panggung terbelah jadi strip berputar dari frame sebelumnya, berhenti satu per beat); insert ekstrem pada properti pemicu; lampu mati ke satu top spot, frame tidak berubah; tile flip; push ke detail lalu tahan; snap kembali ke wide pada satu beat; split screen dua media berdampingan.
- **Suara:** musik dulu — grid tempo dan tabel cue sebelum animasi apa pun; tiap hit gambar mendarat pada cue yang terdaftar. Groove konstan + satu instrumen warna per medium (toy piano untuk krayon, shakuhachi/guqin untuk tinta, square beep untuk terminal, vibes untuk cetak, arpeggio pulsa untuk pixel, mesin ketik untuk drafting, clave untuk Swiss, kalimba untuk clay, koto untuk woodcut). Foley mengikuti medium. Opsi akselerasi: brass run naik ke tiap speed-up; kunci naik satu langkah per ronde; nilai not dibelah dua alih-alih mengubah tempo. Hening nyata minimal satu sebelum hit terbesar. Host meneriakkan tiap perintah sedikit *setelah* stab supaya brass tidak menutupi; hero sangat sedikit kata. Duck musik ~11 dB dan foley ~6 dB di bawah suara. −14 LUFS.
- **Gerakan khas:** ganti style per game; kata perintah (satu kata kerja = naskah + subtitle + downbeat); nyawa sebagai UI (counter 3→2→1 berkedip membangun ketegangan sendiri); SPEED UP (semua naik bersama); kegagalan jadi solusi (material kegagalan sebelumnya kembali di game final sebagai jawaban); boss mencampur aturan (game final dibangun dari potongan media sebelumnya); instant replay.
- **Aturan pakai ulang:** satu kata perintah = naskah + subtitle + downbeat (slam ~3 frame, lalu susut ke tag sudut); lima hal berakselerasi bersama (tempo, panjang game, dwell, command hold, frame rate); timer terlihat dan pada beat; transisi lewat frame-dalam-frame (push 0,25 dtk / shrink 0,33 dtk + stamp ✓/✗); hero dikenali lewat 2–3 tanda siluet yang bertahan lintas medium; satu aksen mengikuti hero; kegagalan diperankan + replay instan bila perlu dipahami.
- **Cocok untuk Shorts:** Shorts game/quiz yang sangat cepat ("tebak dalam 5 detik" dengan medium yang berganti tiap soal); tutorial langkah-demi-langkah di mana tiap langkah digambar dalam medium berbeda; serial tantangan dengan papan nyawa; format "SPEED UP" untuk montase proses (memasak, merakit, deadline).

---

# Perbandingan Cepat — 8 Style

| Style | Medium | Tempo | Warna kunci | Kamera khas | Paling cocok untuk Shorts |
|---|---|---|---|---|---|
| **scifi-toon** ★ | Kartun 2D, outline boiling | Dialog, 12 fps karakter | Satu palet per dunia | Reaction close-up | Kartun komedi, duo, dunia paralel |
| **backrooms** ★ | VHS camcorder 4:3, 3D low-res | Satu take lambat, hening | Satu hue sakit + 1 sinyal jenuh | POV handheld, OSD | Horor tingkat atas, serial "aturan" |
| **paper-popup** ★ | Kertas + meja nyata (3D) | Pop-up back-to-front, 60 fps | Satu hue per spread | Makro, DOF tangan | Cerita buku, affiliate produk |
| **tilt-shift** ★ | 3D fotoreal, DOF band | Time-lapse stutter 8 Hz | Jenuh cerah, bayangan biru | Tinggi 45–55°, pita tajam | Dunia mini 3D, montase, sistem |
| silhouette-rhythm | Siluet 2D + shader langit/air | Pose pada beat, freeze | Hitam vs langit hangat | Telephoto, matahari besar | Shorts musikal, opening/ending |
| precise-mechanism | 3D cel, warna per sistem | Master clock, slow-mo kontak | Kuning/hijau/violet + 1 aksen | Orbit, section, explode | Penjelas cara kerja, teardown |
| hardcore-info | 3D → garis tinta di kertas | 24 fps, lift on the beat | Kertas hangat + 1 aksen #FF4D1A | Section sweep, dive | Penjelas teknis padat, bedah gadget |
| microgame | Multi-medium, frame-dalam-frame | Akselerasi 5 hal bersama | Palet pesta + palet per medium | Push ke layar game | Quiz/game cepat, tutorial multi-langkah |

★ = 4 style utama pengguna.

# Aturan Umum Lemo-Opuscar (berlaku untuk semua style)

- **Subtitle:** tahan ≥ max(1,8 dtk, durasi bicara + 0,6 dtk). Ini konsisten di semua STYLE.md.
- **Mix:** master −14 LUFS di semua style.
- **Hening adalah alat:** hampir semua style memakai hening/silence sebagai punchline atau momen terkuat — bukan sekadar jeda.
- **Transisi milik mediumnya:** tidak ada dissolve generik — tiap style punya transisinya sendiri (swirl wipe, tape tear, page turn, speed ramp, black wipe, dive ke material).
- **Satu hal yang menonjol:** tiap style punya SATU elemen yang tidak boleh dipakai di tempat lain (warna glow hanya untuk portal; satu warna jenuh hanya untuk sinyal; satu aksen hanya untuk jalur; satu palet per dunia).
- **Engine:** semua demo dibuat dengan kode (three.js / Canvas2D / shader) dan di-render frame-by-frame — sama seperti pipeline pengguna (engine deterministik + `renderAtTime` + render frame di pc2). Teknik di `demo/` tiap style bisa dibaca sebagai referensi implementasi setelah treatment ditulis.
