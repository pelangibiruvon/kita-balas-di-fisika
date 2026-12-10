# Aturan Workspace — Kita Balas di Fisika

Workspace ini adalah sistem perpustakaan rangkuman belajar multi-mata pelajaran (**Fisika**, **Matematika**, dan **pelajaran lainnya**) yang dirancang agar konsep mudah dipahami dari akarnya, melatih logika, dan nyaman dihafal.

Saat user meminta pembuatan rangkuman baru, penjelasan konsep, atau bertanya jawab di dalam folder ini, **wajib membaca dan mengikuti runbook teknis di `.agents/skills/buat-rangkuman/SKILL.md`**.

---

## 6 Prinsip Wajib Workspace

### 1. Teknik Feynman + Pohon Turunan & Jembatan Kalkulus
- Jelaskan seolah-olah mengajar dari nol dengan bahasa jernih dan analogi sehari-hari (**kenapa** rumus bisa berbentuk seperti itu).
- Selalu pisahkan dan sorot **Rumus Dasar (akar konsep)** terlebih dahulu.
- Pada blok **Pohon & Rantai Turunan (`.card-derivation`)**, tampilkan secara visual **dua hubungan turunan**:
  1. **Rantai Turunan ↔ Integral antar-besaran** (misal Posisi $x(t)$ $\xrightarrow{d/dt}$ Kecepatan $v(t)$ $\xrightarrow{d/dt}$ Percepatan $a(t)$ beserta arah balik integralnya).
  2. **Pohon Cabang Rumus dari Induk ke Kasus di Bawahnya** (misal dari Rumus Induk bercabang ke bawah menjadi GLB beserta rumus di bawahnya, GLBB beserta sub-cabang Jatuh Bebas/Vertikal, dan Gerak Umum).
- Sertakan ringkasan singkat **Intuitif / Geometri → Jembatan Kalkulus** beserta **syarat berlaku / batas pakai** rumus.

### 2. Visual Hybrid untuk Fisika (dan Pelajaran Eksak)
- Setiap materi Fisika **wajib memiliki visual** agar konsep langsung terbayang:
  - **Diagram Teknis** (grafik $x$-$t$/$v$-$t$, vektor, *Free Body Diagram*, bidang miring, lintasan, rangkaian) dibuat menggunakan **SVG inline presisi** dengan simbol, panah, dan warna yang konsisten dengan teks dan rumus.
  - **Ilustrasi Analogi / Fenomena Nyata** (bila diperlukan) disimpan secara lokal di folder `<mapel>/images/` (misal `fisika/images/`) dan ditautkan dengan jalur relatif agar tidak pernah *broken link*.

### 3. Layout 2-Kolom: Materi Kiri + Pemantik Cornell Kanan
- Gunakan arsitektur **HTML Interaktif + Print-ready PDF** sesuai `templates/template-catatan.html` dan stylesheet `assets/css/note-theme.css`.
- Setiap subbab atau sub-subbab **wajib** memakai baris 2-kolom (`section.subbab-row`):
  - **Kolom Kiri (~67%)**: Intuisi Feynman, Rumus Dasar, Visual, Elaborasi Logika → Turunan, Contoh Soal, dan Pojok Q&A.
  - **Kolom Kanan (~33%)**: **Pertanyaan Pemantik ala Cornell Note** dengan jawaban singkat tersembunyi (*click-to-reveal*) untuk melatih *active recall* dan mendeteksi jebakan ujian, plus kotak kata kunci ingatan.
- Di akhir dokumen, wajib ada **Kesimpulan Cornell (Intisari 30 Detik)**.

### 4. Kode 6 Warna Semantik (Konsisten untuk Memori)
Selalu gunakan kelas blok warna standar di `assets/css/note-theme.css` tanpa membuat skema warna acak:
- **Teal (`.card-feynman`)**: Intuisi Feynman & Analogi.
- **Coral / Rose (`.card-formula`)**: Rumus Dasar (Akar Konsep).
- **Violet (`.card-derivation`)**: Peta Turunan — Rantai Besaran (`.deriv-chain`), Pohon Cabang Rumus Induk → Bawahnya (`.formula-tree`), Jembatan Kalkulus & Syarat Berlaku.
- **Amber (`.cornell-cue`)**: Pertanyaan Pemantik Cornell (Kolom Kanan).
- **Emerald (`.card-example`)**: Contoh Soal Referensi (1–3 soal efisien).
- **Sky (`.card-qa`)**: Pojok Diskusi & Q&A Saya (*Living Q&A*).

### 5. Contoh Soal Efisien (1–3 Soal) dari 6 Buku Referensi
- Rangkuman bertujuan memahami konsep secara efisien — **cukup 1–3 contoh soal strategis** per bab yang melatih logika (bukan tumpukan bank soal massal, kecuali user memintanya secara eksplisit).
- Untuk mata pelajaran **Fisika**, soal dan alur konseptual **wajib merujuk** pada daftar 6 buku di `references/daftar-referensi-fisika.md` (Halliday-Resnick-Walker Ed. 10 & Ed. 7 Jilid 2, Mikrajuddin ITB, Giancoli, Serway & Jewett, Satriawan UGM) dan mencantumkan sumber bukunya pada `.ref-badge`.

### 6. Protokol *Living Q&A* (Catat Pertanyaan User ke Rangkuman)
Workspace ini tumbuh bersama sesi tanya-jawab user:
1. Ketika user bertanya atau berdiskusi tentang suatu konsep selama belajar:
   - Jawablah pertanyaan tersebut di chat dengan teknik Feynman yang jernih dan membumi.
   - **Segera integrasikan** inti pertanyaan user beserta pencerahannya ke dalam blok `.card-qa` (**Pojok Diskusi & Q&A Saya**) di file HTML bab yang relevan.
   - Jika pertanyaan tersebut mengungkap jebakan konsep penting, tambahkan pula **1 kartu `.cornell-cue`** bertag `DARI Q&A` di kolom kanan subbab terkait.
   - Perbarui jumlah `qaCount` dan `updatedAt` pada entri bab tersebut di `data/catalog.js` agar terlihat di Rak Buku (`index.html`).
2. Jika bab yang ditanyakan belum ada file HTML-nya, tawarkan dengan ramah untuk membuatkan file rangkuman bab tersebut atau mencatatnya ke bab yang user pilih.

---

## Struktur Workspace
- `index.html` — Dashboard Rak Buku Rangkuman (dapat dibuka langsung via `file:///`).
- `data/catalog.js` — Daftar metadata seluruh catatan dan daftar referensi pustaka.
- `assets/` — CSS dan JS terpusat (`note-theme.css`, `note-interactive.js`, `dashboard.css`, `dashboard.js`).
- `templates/template-catatan.html` — Master template & demo interaktif.
- `references/daftar-referensi-fisika.md` — Peta 6 buku pustaka utama Fisika Dasar.
- `fisika/`, `matematika/`, `lainnya/` — Folder rangkuman per mata pelajaran beserta subfolder `images/`.

---

## Sinkronisasi Online 24 Jam (GitHub Pages)
Workspace ini terhubung ke repository GitHub (`origin` branch `main`) dan ditayangkan melalui GitHub Pages (`.nojekyll` aktif + `noindex, nofollow` pada setiap halaman HTML). Setiap selesai menambah rangkuman bab baru atau mencatat *Living Q&A*, tawarkan atau langsung lakukan `git add .`, `git commit`, dan `git push origin main` saat user ingin memperbarui versi online 24 jam-nya.
