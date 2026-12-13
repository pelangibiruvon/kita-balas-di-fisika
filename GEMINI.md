# Aturan Workspace — Kita Balas di Fisika

Workspace ini adalah sistem perpustakaan rangkuman belajar multi-mata pelajaran (**Fisika**, **Matematika**, dan **pelajaran lainnya**) yang dirancang agar konsep mudah dipahami dari akarnya, melatih logika, dan nyaman dihafal.

## ⚡ Instruksi Eksekusi Cepat (WAJIB DIPATUHI)
- Seluruh standar HTML, kelas CSS, 6 buku referensi, prosedur Q&A, skema `data/catalog.js`, dan perintah Git **sudah lengkap di file `GEMINI.md` ini** (otomatis aktif di setiap percakapan baru).
- **JANGAN** membaca ulang `templates/template-catatan.html`, `assets/css/note-theme.css`, atau `references/daftar-referensi-fisika.md` saat membuat rangkuman baru. Cukup baca file materi user (jika ada) dan `data/catalog.js`, lalu langsung buat file catatan, perbarui `data/catalog.js`, dan upload.
- **JANGAN** menjalankan server HTTP lokal atau membuka browser subagent saat membuat/memperbarui rangkuman rutin kecuali user memintanya secara khusus — agar proses langsung jalan cepat tanpa menunggu lama.

---

## Alur Kerja Harian (Materi → Langsung Upload → Belajar & Diskusi → Upload Diskusi Sesuai Persetujuan)

1. **Tahap 1 — Terima Materi → Rangkum + Tambahan Referensi → Langsung Upload**
   - Saat user mengirim materi/topik baru, langsung buat `<mapel>/<nomor>-<slug>.html` yang menggabungkan materi user dengan penjelasan konseptual & contoh soal (untuk Fisika pakai 6 buku di bawah; mapel lain pakai sumber user/buku teks standar). Daftarkan ke `data/catalog.js`, lalu **langsung `git push origin main`** dan kirim link `https://pelangibiruvon.github.io/kita-balas-di-fisika/<path>`.
2. **Tahap 2 — Belajar di GitHub Pages → Sesi Diskusi di Chat**
   - Jawab pertanyaan diskusi user di chat dengan Teknik Feynman yang jernih dan tetap mengacu pada buku referensi.
3. **Tahap 3 — Upload Hasil Diskusi Sesuai Persetujuan (`GATE UPDATE DISKUSI`)**
   - **DILARANG `git push` hasil diskusi secara otomatis tanpa persetujuan eksplisit user.**
   - Setelah disetujui, masukkan poin diskusi ke `.card-qa` (`.qa-group.is-konsep` atau `.qa-group.is-kasus`) + `.cornell-cue` (`DARI Q&A`) bila relevan, perbarui `qaCount` & `updatedAt` di `data/catalog.js`, baru push ke `origin main`.

---

## 7 Prinsip Wajib Workspace (Halliday × Feynman × Cornell)

1. **Alur Induktif Halliday × Teknik Feynman + Peta Turunan**
   - **Pembuka Bab (`.chapter-opener`)**: pasang 1 blok 2-kolom tepat di bawah `header.note-header` berisi **🎯 Target Belajar** (`.opener-col`) dan **💡 Inti Cepat / *Key Ideas*** (`.opener-col.is-key-ideas`) agar tiap subbab langsung masuk ke fenomena.
   - **Alur Subbab (Bercerita-Terstruktur, 1–2 paragraf padat per tahap)**:
     1) **Hook Fenomena/Demo Nyata & Mini-Sejarah** (analogi sehari-hari + mengapa konsep lahir) → kunci dengan kotak **`.rule-star`** (`★ Aturan Kualitatif`) & *zoom-in* mekanisme mikroskopis sebelum angka/matematika keluar.
     2) **Peringatan Batas Pakai SEBELUM Rumus (`.caution-pre`)** → baru **Rumus Dasar** (`akar konsep`) + **Uji Tanda/Arah & Tips Pengerjaan (`.formula-sign-check`)** + **`.aside-box`** (`An Aside`: koneksi rumus lintas bab). *Lintas mapel*: untuk Matematika/lainnya, pakai alur setara (Masalah Konkret → Intuisi/Aturan Kualitatif → Syarat Domain sebelum rumus → Uji Kasus Sederhana → Contoh 4-Tahap).
     3) **Visual "Diagram Bicara"** (`.card-visual`) dengan kotak anotasi/callout singkat yang menunjuk langsung ke bagian gambar.
     4) **Peta Turunan (`.card-derivation`)**: tampilkan **`.deriv-chain`** (rantai turunan `d/dt` ↔ integral `∫ dt`), **`.formula-tree`** (Rumus Induk → cabang kasus di bawahnya), jembatan kalkulus (`.step-list`), dan syarat berlaku (`.condition-box`).
     5) **Uji Cepat `✓ Checkpoint`**: pakai kotak krem klik-buka **`.card-checkpoint`** di kolom kiri untuk uji visual/ranking di sela teori sebelum contoh soal, dan badge **`.cue-badge.is-checkpoint`** (`✓ CHECKPOINT`) di Cornell kanan untuk uji konsep cepat.
2. **Visual untuk Fisika & Pelajaran Eksak (Prioritas Hemat Token & Sesuai Kurikulum)**
   - Wajib memiliki visual di `.card-visual` / `.example-visual` dengan urutan prioritas: (1) **gambar/screenshot langsung dari materi user** simpan ke `<mapel>/images/` (`<img class="local-figure-img" src="images/..." alt="..." />`), (2) **gambar dari sumber lain sesuai kurikulum** simpan lokal ke `<mapel>/images/`, (3) **SVG inline ringkas (`svg.svg-diagram`)** hanya jika gambar cocok belum tersedia. Setiap gambar wajib disertai `<figcaption>` & penjelasan fisis.
3. **Layout 2-Kolom: Materi Kiri + Pemantik Cornell Kanan**
   - Setiap subbab memakai `<section class="subbab-row" id="subbab-X" data-subbab="X.Y Judul">`: **`.col-content` (~67%)** berisi alur induktif + Peta Turunan + Checkpoint + Contoh Soal + Q&A; **`aside.col-cornell` (~33%)** berisi 2–4 kartu `.cornell-cue` (`is-logika`, `is-jebakan`, `is-intuisi`, `is-aplikasi`, `is-checkpoint`, `is-qa`) + `.cornell-keywords`. Tutup bab dengan `footer.note-summary` (3 kartu `.summary-card`).
4. **Kode 6 Warna Semantik (`assets/css/note-theme.css`) + Checkpoint**
   - **Teal (`.card-feynman`, `.rule-star`)**: Hook Fenomena, Intuisi Feynman & Aturan `★`.
   - **Coral/Rose (`.card-formula`, `.caution-pre`, `.formula-sign-check`, `.aside-box`)**: Peringatan pra-rumus, Rumus Dasar, Uji Tanda & Koneksi Bab.
   - **Violet (`.card-derivation`)**: `.deriv-chain`, `.formula-tree`, `.step-list`, `.condition-box`.
   - **Amber / Gold (`.cornell-cue`, `.card-checkpoint`)**: Pemantik Cornell Kanan & kotak Checkpoint Kiri.
   - **Emerald (`.card-example`, `.sp-stages`)**: Contoh Soal 4-Tahap langsung di akhir subbab berumus.
   - **Sky (`.card-qa`)**: Pojok Diskusi & Q&A Saya (*Living Q&A*) 2 bagian (Pengertian & Konsep vs Soal Hitungan & Kasus Nyata).
5. **Contoh Soal Bergambar 4-Tahap per Subbab Berumus (1–2 Soal Efisien)**
   - **Setiap subbab yang memuat rumus baru wajib langsung ditutup minimal 1 contoh soal (`.card-example`) sebelum subbab berikutnya** (tetap 1–2 soal strategis, bukan massal kecuali diminta).
   - **Prioritas Soal Fisika Bergambar**: utamakan sketsa khas soal ujian di `<figure class="example-visual">` (utamakan screenshot materi/sumber kurikulum di `<mapel>/images/`, atau SVG Diagram Bicara ringkas jika gambar belum ada; boleh tanpa gambar hanya jika soal sangat dasar).
   - **Wajib 4 Tahap Berlabel (`.sp-stages`)**: `🔑 KEY IDEA` (`.is-key-idea`) → `🧭 Reasoning & Sketsa FBD` (`.is-reasoning`) → `🧮 Perhitungan & Cek Jebakan` (`.is-calc`) → `🌍 Makna Fisis & Sanity Check` (`.is-meaning`). Gunakan format **bertingkat `a → b → c`** khusus subbab inti/vektor. Cantumkan sumber di `.ref-badge`.
6. **Protokol *Living Q&A* 2-Bagian (Sesuai Persetujuan User)**
   - Blok `.card-qa` wajib dibagi dua dalam `.qa-split`: (1) `.qa-group.is-konsep` (**Pengertian & Konsep**: *"mengapa ada"*, asal-usul & makna fisis), dan (2) `.qa-group.is-kasus` (**Soal Hitungan & Kasus Nyata**: kasus kehidupan nyata & jebakan hitungan). Tunggu persetujuan user sebelum upload; jika bab belum ada, tawarkan buat bab baru.
7. **Keterangan Lambang & Satuan (Sekali Saja per Bab, Tanpa Pengulangan)**
   - Cantumkan lambang + satuan SI di `.symbol-legend` pada **kemunculan pertama** di bab itu. **Jangan diulang** pada rumus atau soal berikutnya dalam 1 bab yang sama — jelaskan lambang yang benar-benar baru saja.

---

## 📚 6 Buku Referensi Utama Fisika Dasar

1. **Halliday, D., Resnick, R., & Walker, J. (2013).** *Fundamentals of Physics* (10th ed.). Wiley. — *Kerangka induktif, checkpoint, kalkulus jernih, soal bertingkat.*
2. **Mikrajuddin, A. (2016).** *Fisika Dasar 1*. Bandung: ITB. — *Runtut berbahasa Indonesia, jembatan kalkulus & notasi TPB/S1.*
3. **Giancoli, D. C. (2005).** *Physics: Principles with Applications* (Vol. 1). Pearson. — *Analogi sehari-hari (Feynman) & konsep.*
4. **Jewett, J. W., & Serway, R. (2008).** *Physics for Scientists and Engineers with Modern Physics*. — *Diagram vektor/FBD tajam.*
5. **Satriawan, M. (2012).** *Fisika Dasar*. Departemen Fisika, UGM. — *Definisi padat & soal standar kuliah Indonesia.*
6. **Halliday, Resnick, & Walker (2010).** *Fisika Dasar Edisi 7 Jilid 2*. Jakarta: Erlangga. — *Rujukan Fisika Dasar 2 (ID).*

Format tag `.ref-badge`: `📚 Ref: PPT Materi Kuliah`, `📚 Ref: Halliday, Resnick & Walker (Ed. 10, Bab X)`, `📚 Ref: Mikrajuddin Abdullah (ITB, 2016, Bab X)`, atau `📚 Ref: Slide Kuliah & Halliday Ed. 10`.

---

## 🧩 Blueprint HTML, KaTeX & SVG Siap Pakai

### Penamaan File & `<head>` Wajib (`<mapel>/<nomor>-<slug>.html`)
- Lokasi file: `fisika/01-nama-bab.html`, `matematika/01-nama-bab.html`, atau `lainnya/01-nama-bab.html`.
```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Judul Bab — Kita Balas di Fisika</title>
  <link rel="stylesheet" href="../assets/css/note-theme.css" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>
  <script defer src="../assets/js/note-interactive.js"></script>
</head>
```

### Struktur Elemen & Kelas Standar (`<body>`)
- **Toolbar & Banner**: `nav.note-toolbar` > `.toolbar-inner` > `.toolbar-group` (`a.toolbar-btn[href="../index.html"]`, `select#toc-jump.toolbar-select`) + `.toolbar-group` (`button#btn-toggle-all-cues.toolbar-btn`, `button#btn-toggle-grid.toolbar-btn`, `button#btn-print-pdf.toolbar-btn.is-primary`), lalu `div#offline-math-banner.offline-math-banner`.
- **Kertas & Header**: `main.note-shell` > `article.note-sheet.has-dot-grid` > `header.note-header` (`.header-top-row` [`.badge-group` (`span.subject-badge.is-fisika|is-matematika|is-lainnya`, `span.chapter-badge`), `span.header-refs`], `h1.note-title`, `p.note-subtitle`, `div.color-legend` [6 `span.legend-pill.is-teal|is-rose|is-violet|is-amber|is-emerald|is-sky`]).
- **Pembuka Bab** (di bawah `</header>`):
  ```html
  <section class="chapter-opener" aria-label="Target Belajar dan Inti Cepat"><div class="opener-grid">
    <div class="opener-col"><div class="opener-head">🎯 Target Belajar (Learning Objectives)</div><ol class="opener-list"><li>...</li></ol></div>
    <div class="opener-col is-key-ideas"><div class="opener-head">💡 Inti Cepat (Key Ideas)</div><ul class="opener-list"><li>...</li></ul></div>
  </div></section>
  ```
- **Daftar Subbab (`div.subbab-list`)**: tiap subbab `<section class="subbab-row" id="subbab-1" data-subbab="1.1 Judul">`:
  - **Kolom Kiri (`.col-content`)**:
    - `.subbab-heading` > `span.subbab-num` (atau `.is-emerald`) + `h2`.
    - `.card-feynman`: `.card-eyebrow` + `<p>` hook fenomena & mini-sejarah + `<div class="rule-star"><span class="rule-star-icon">★</span><div class="rule-star-body"><strong>Aturan Kualitatif:</strong> ...</div></div>`.
    - `.card-formula`: `.card-eyebrow` + `.caution-pre` (*peringatan sebelum rumus*) + `.formula-grid` (atau `.is-single`) berisi `.formula-item` (`.formula-math` + `p.formula-caption`) + `.symbol-legend` (`.symbol-legend-title` & `.symbol-chip` lambang baru) + `.formula-sign-check` (uji tanda/tips) + `.aside-box` (*An Aside*).
    - `figure.card-visual`: `.visual-header` + `<img class="local-figure-img" src="images/..." alt="..." />` atau `svg.svg-diagram` (*Diagram Bicara* ber-callout) + `<figcaption>`.
    - `.card-derivation`: `.card-eyebrow` + `.deriv-chain` (`.chain-node` [`.chain-label`, `.chain-sym`] + `.chain-link` [`.chain-op.is-diff`, `.chain-op.is-int`]) + `.formula-tree` (`.tree-root` [`.tree-badge`, `.tree-root-math`] + `.tree-branches` > `.tree-branch.is-teal|is-violet|is-rose` [`.branch-head` > `.branch-title`, `.branch-cond`; `.branch-children` > `.child-formula` > `.child-math`, `.child-note`; opsional `.branch-sub` > `.sub-label`, `.sub-pills` > `.sub-pill`]) + `ol.step-list` (`li.step-item` > `span.step-num`, `.step-body` + `.math-block`) + `.condition-box`.
    - `.card-checkpoint` *(uji visual/ranking di sela teori sebelum contoh soal)*:
      ```html
      <div class="card-checkpoint">
        <div class="checkpoint-head"><span class="checkpoint-badge">✓ Checkpoint 1</span></div>
        <div class="checkpoint-body"><p>Pertanyaan logika/ranking tanpa hitungan...</p></div>
        <button type="button" class="checkpoint-toggle" aria-expanded="false">👁️ Cek Jawaban Checkpoint</button>
        <div class="checkpoint-answer"><p><strong>Jawaban:</strong> ...</p></div>
      </div>
      ```
    - `.card-example`: `.card-eyebrow` (judul + `span.ref-badge`) + `.example-problem` (`<p>` soal + `<figure class="example-visual">` + `<figcaption>`) + `.sp-stages`:
      ```html
      <div class="sp-stages">
        <div class="sp-stage is-key-idea"><span class="sp-label">🔑 KEY IDEA</span><p>...</p></div>
        <div class="sp-stage is-reasoning"><span class="sp-label">🧭 Reasoning &amp; Sketsa Arah</span><p>...</p></div>
        <div class="sp-stage is-calc"><span class="sp-label">🧮 Perhitungan &amp; Cek Jebakan</span><p>...</p></div>
        <div class="sp-stage is-meaning"><span class="sp-label">🌍 Makna Fisis &amp; Sanity Check</span><p>... ✓</p></div>
      </div>
      ```
    - `.card-qa` (wajib 2 bagian dalam `.qa-split`): `.card-eyebrow` + `.qa-split` berisi `.qa-group.is-konsep` (`.qa-group-head` [`.qa-group-title`, `.qa-group-badge`] + `.qa-list` [`.qa-item` > `p.qa-question` + `.qa-answer`, atau `p.qa-empty`]) dan `.qa-group.is-kasus`.
  - **Kolom Kanan (`aside.col-cornell`)**: `.cornell-header` + 2–4 `article.cornell-cue` (`button.cue-trigger` > `.cue-meta` [`span.cue-badge.is-logika|is-jebakan|is-intuisi|is-aplikasi|is-checkpoint|is-qa`, `p.cue-question`] + `span.cue-chevron`; `div.cue-answer`) + `div.cornell-keywords`.
- **Footer Kesimpulan**: `footer.note-summary` > `.summary-title-row` (`span.summary-pill`) + `.summary-grid` (3 `div.summary-card.is-teal|is-violet|is-rose`).

### Aturan KaTeX & Visual (Gambar Lokal / SVG)
- **Selalu** pakai `\(...\)` (inline) dan `\[...\]` (display) — jangan pakai `$` mentah; tulis `<` / `>` di rumus sebagai `\lt` / `\gt`.
- **Gambar Lokal**: simpan gambar materi/sumber ke `<mapel>/images/` + wajib `<figcaption>`. **SVG**: `viewBox` + `class="svg-diagram"`, ID `<marker id="...">` unik per SVG, tambahkan callout *Diagram Bicara* secukupnya tanpa menumpuk teks lain.

---

## 📦 Katalog `data/catalog.js` & Push ke GitHub Pages

1. Tambahkan/perbarui objek di array `window.STUDY_CATALOG` di `data/catalog.js` (tetap file `.js`, jangan diubah menjadi `fetch()` JSON agar `file:///` tetap jalan):
```js
{
  id: "fisika-01-kinematika-1d",
  subject: "fisika", // "fisika" | "matematika" | "lainnya" | "template"
  subjectLabel: "Fisika Dasar 1",
  chapter: "Bab 01",
  title: "Judul Bab",
  subtitle: "Ringkasan 1 kalimat fokus logika bab.",
  path: "fisika/01-nama-bab.html",
  references: ["Halliday Ed.10 Bab 2", "Mikrajuddin ITB Bab 2"],
  tags: ["Feynman", "Kalkulus", "Contoh Soal"],
  qaCount: 0,
  updatedAt: "2026-12-10",
  isTemplate: false
}
```
2. **Perintah Upload ke GitHub Pages (Windows PowerShell)** — selalu refresh PATH terlebih dahulu:
   - Untuk **materi baru** → langsung jalankan; untuk **hasil diskusi / Living Q&A** → tunggu persetujuan user dulu:
   ```powershell
   $env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User"); git add .; git commit -m "Tambah rangkuman: <judul>"; git push origin main
   ```
3. **Link Web Live 24 Jam** untuk dibagikan ke user:
   - Rak Buku: `https://pelangibiruvon.github.io/kita-balas-di-fisika/`
   - Halaman Bab: `https://pelangibiruvon.github.io/kita-balas-di-fisika/<path>`
