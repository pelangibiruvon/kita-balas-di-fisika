# Aturan Workspace — Kita Balas di Fisika

Workspace ini adalah sistem perpustakaan rangkuman belajar multi-mata pelajaran (**Fisika**, **Matematika**, dan **pelajaran lainnya**) yang dirancang agar konsep mudah dipahami dari akarnya, melatih logika, dan nyaman dihafal.

## ⚡ Instruksi Eksekusi Cepat (WAJIB DIPATUHI)
- Seluruh standar HTML, kelas CSS, 6 buku referensi, prosedur Q&A, skema `data/catalog.js`, dan perintah Git **sudah lengkap di file `GEMINI.md` ini** (otomatis aktif di setiap percakapan baru).
- **JANGAN** membaca ulang `templates/template-catatan.html`, `assets/css/note-theme.css`, atau `references/daftar-referensi-fisika.md` saat membuat rangkuman baru. Cukup baca file materi user (jika ada) dan `data/catalog.js`, lalu langsung buat file catatan, perbarui `data/catalog.js`, dan upload.
- **JANGAN** menjalankan server HTTP lokal atau membuka browser subagent saat membuat/memperbarui rangkuman rutin kecuali user memintanya secara khusus — agar proses langsung jalan cepat tanpa menunggu lama.

---

## Alur Kerja Harian (Materi → Langsung Upload → Belajar & Diskusi → Upload Diskusi Sesuai Persetujuan)

1. **Tahap 1 — Terima Materi → Rangkum + Tambahan Referensi → Langsung Upload ke GitHub Pages**
   - Saat user mengirimkan file materi atau topik baru, langsung buatkan halaman rangkuman HTML lengkap (`<mapel>/<nomor>-<slug>.html`) yang menggabungkan materi user dengan **tambahan penjelasan konseptual & contoh soal** (untuk **Fisika** mengacu pada 6 buku di bawah; untuk mata pelajaran lain pakai sumber user atau buku teks standar yang sesuai). **Setiap subbab yang memuat rumus baru wajib langsung diikuti contoh soal (diambil dari PPT/file materi user atau buku referensi) sebelum masuk ke subbab berikutnya**, lengkap dengan Pohon & Rantai Turunan, visual SVG/lokal, dan Pemantik Cornell kanan, lalu daftarkan ke `data/catalog.js`.
   - **Langsung upload ke web (`git add`, `git commit`, `git push origin main`)** dan kirim link GitHub Pages-nya (`https://pelangibiruvon.github.io/kita-balas-di-fisika/<path>`) agar user bisa langsung membaca dan belajar dari web 24 jam.
2. **Tahap 2 — Belajar di GitHub Pages → Sesi Diskusi di Chat**
   - Setelah user belajar dari catatan di GitHub Pages, user berdiskusi atau menanyakan bagian yang belum dipahami di chat. Jawablah dengan Teknik Feynman yang jernih dan tetap mengacu pada buku sumber referensi.
3. **Tahap 3 — Upload Hasil Diskusi ke GitHub Sesuai Persetujuan User (`GATE UPDATE DISKUSI`)**
   - **DILARANG meng-upload (`git push`) hasil diskusi ke GitHub Pages secara otomatis tanpa persetujuan user.**
   - Setelah diskusi selesai atau saat user memberi persetujuan eksplisit untuk memperbarui catatan, integrasikan poin diskusi ke sub-bagian `.card-qa` yang sesuai (`.qa-group.is-konsep` atau `.qa-group.is-kasus`) + kartu `.cornell-cue` (`DARI Q&A`) bila relevan + perbarui `qaCount` & `updatedAt` di `data/catalog.js`, baru jalankan `git add`, `git commit`, dan `git push origin main`.

---

## 7 Prinsip Wajib Workspace

1. **Teknik Feynman + Pohon Turunan & Jembatan Kalkulus**
   - Jelaskan seolah-olah mengajar dari nol dengan bahasa jernih dan analogi sehari-hari (**kenapa** rumus berbentuk seperti itu).
   - Pisahkan dan sorot **Rumus Dasar (akar konsep)** terlebih dahulu.
   - Pada blok **Pohon & Rantai Turunan (`.card-derivation`)**, tampilkan secara visual **dua hubungan turunan**:
     1) **Rantai Turunan ↔ Integral antar-besaran** (`.deriv-chain`, misal Posisi `x(t)` → `d/dt` → Kecepatan `v(t)` → `d/dt` → Percepatan `a(t)` beserta arah balik `∫ dt`).
     2) **Pohon Cabang Rumus dari Induk ke Kasus di Bawahnya** (`.formula-tree`, misal dari Rumus Induk bercabang ke bawah menjadi GLB beserta rumus di bawahnya, GLBB beserta sub-cabang Jatuh Bebas/Vertikal, dan Gerak Umum).
   - Sertakan ringkasan **Intuitif / Geometri → Jembatan Kalkulus** (`.step-list`) beserta **syarat berlaku / batas pakai** (`.condition-box`).
2. **Visual untuk Fisika & Pelajaran Eksak (Prioritas Hemat Token & Sesuai Kurikulum)**
   - Setiap materi Fisika **wajib memiliki visual** di dalam `.card-visual` / `.example-visual` dengan urutan prioritas berikut:
     1) **Utamakan gambar / screenshot langsung dari materi user** (ekstrak gambar dari PPT/PDF atau salin gambar yang dikirim user ke `<mapel>/images/` dan tampilkan memakai `<img class="local-figure-img" src="images/nama-file.png" alt="..." />`).
     2) **Ambil dari sumber lain yang sesuai kurikulum** (buku referensi/sumber terbuka lain), simpan lokal ke `<mapel>/images/` agar tidak pernah *broken link*.
     3) **Buat SVG inline ringkas (`svg.svg-diagram`)** hanya jika gambar yang cocok belum tersedia di sumber user maupun sumber lain — jaga tetap sederhana agar hemat token.
   - **Wajib Penjelasan**: Setiap gambar/screenshot yang ditempel **wajib selalu dilengkapi penjelasan** (di `<figcaption>` maupun uraian makna fisis/vektor di teks) agar konsepnya langsung dipahami.
3. **Layout 2-Kolom: Materi Kiri + Pemantik Cornell Kanan**
   - Setiap subbab atau sub-subbab wajib memakai `<section class="subbab-row" id="subbab-X" data-subbab="X.Y Judul">`:
     - **Kolom Kiri (`.col-content`, ~67%)**: Intuisi Feynman, Rumus Dasar, Visual, Pohon & Rantai Turunan, **Contoh Soal (langsung di subbab berumus sebelum subbab berikutnya)**, dan Pojok Q&A.
     - **Kolom Kanan (`.col-cornell`, ~33%)**: 2–4 kartu **Pertanyaan Pemantik ala Cornell Note** (`.cornell-cue`) dengan jawaban singkat *click-to-reveal* (`is-logika`, `is-jebakan`, `is-intuisi`, `is-aplikasi`, `is-qa`) + `.cornell-keywords`.
   - Di akhir dokumen wajib ada `footer.note-summary` (**Kesimpulan Cornell — Intisari 30 Detik**, 3 kartu `.summary-card`).
4. **Kode 6 Warna Semantik (Gunakan Kelas Standar di `assets/css/note-theme.css`)**
   - **Teal (`.card-feynman`)**: Intuisi Feynman & Analogi.
   - **Coral / Rose (`.card-formula`)**: Rumus Dasar (Akar Konsep).
   - **Violet (`.card-derivation`)**: Peta Turunan — `.deriv-chain`, `.formula-tree`, `.step-list`, `.condition-box`.
   - **Amber (`.cornell-cue`)**: Pertanyaan Pemantik Cornell (Kolom Kanan).
   - **Emerald (`.card-example`)**: Contoh Soal langsung di akhir subbab berumus (dari PPT materi atau referensi).
   - **Sky (`.card-qa`)**: Pojok Diskusi & Q&A Saya (*Living Q&A*) 2 bagian (Pengertian & Konsep vs Soal Hitungan & Kasus Nyata).
5. **Contoh Soal Bergambar per Subbab Berumus (1–2 Soal Efisien)**
   - **Setiap subbab yang memperkenalkan rumus baru wajib langsung diikuti minimal 1 contoh soal (`.card-example`) di dalam subbab itu juga sebelum lanjut ke subbab berikutnya** (tetap efisien: 1–2 soal strategis per subbab berumus untuk melatih logika dan *sanity check*, bukan tumpukan latihan soal massal, kecuali user meminta khusus).
   - **Prioritas Soal Fisika Bergambar (Tipe Ujian)**: untuk Fisika, **utamakan soal yang memiliki gambar skematis khas soal ujian** (misal muatan & titik uji dengan jarak, balok/katrol/bidang miring, rangkaian, vektor, lintasan) di dalam `<figure class="example-visual">` pada `.example-problem`. **Utamakan screenshot/gambar langsung dari PPT/materi user atau sumber lain yang sesuai kurikulum** (disimpan ke `<mapel>/images/` + wajib disertai penjelasan) untuk menghemat token; buat SVG inline ringkas hanya jika gambar soal belum tersedia. Pengecualian: boleh tanpa gambar jika soalnya sangat dasar/fundamental dan memang tidak memerlukan gambar.
   - Sumber soal boleh diambil dari **PPT / file materi yang dikirim user** ATAU dari **6 buku referensi Fisika** di bawah (maupun buku teks standar untuk mapel lain), dengan sumber wajib dicantumkan pada `.ref-badge`.
6. **Protokol *Living Q&A* 2-Bagian (Sesuai Persetujuan User)**
   - Blok `.card-qa` **wajib dibagi dua** dalam `.qa-split`: (1) `.qa-group.is-konsep` untuk pertanyaan **Pengertian & Konsep** (mengapa ada/asal-usul hukum & makna fisis), dan (2) `.qa-group.is-kasus` untuk **Soal Hitungan & Kasus Nyata** (kasus kehidupan nyata, aplikasi & jebakan hitungan).
   - Jawab pertanyaan diskusi user di chat dengan Teknik Feynman + buku referensi, lalu tunggu persetujuan user sebelum upload. Setelah disetujui: masukkan `.qa-item` ke `.qa-group` yang sesuai, tambahkan kartu `.cornell-cue` bertag `DARI Q&A` bila perlu, perbarui `qaCount` & `updatedAt` di `data/catalog.js`, lalu push ke `origin main`.
   - Jika bab yang ditanyakan belum ada file HTML-nya, tawarkan membuatkan rangkuman bab baru atau menyimpannya ke bab pilihan user.
7. **Keterangan Lambang & Satuan (Sekali Saja per Bab, Tanpa Pengulangan)**
   - Setiap bab wajib mencantumkan keterangan lambang beserta satuannya di dalam `.symbol-legend` (contoh: `\(q\) = muatan (\(\text{C}\))`, `\(E\) = medan listrik (\(\text{N/C}\))`) saat lambang tersebut **pertama kali muncul** pada bab itu.
   - **Jangan diulang**: jika lambang yang sama sudah diberi keterangan di rumus atau soal sebelumnya **dalam 1 bab yang sama**, tidak perlu ditulis ulang di rumus atau soal berikutnya pada bab tersebut — cukup jelaskan lambang yang benar-benar baru saja.

---

## 📚 6 Buku Referensi Utama Fisika Dasar

1. **Halliday, D., Resnick, R., & Walker, J. (2013).** *Fundamentals of Physics* (10th ed.). Wiley. — *Checkpoint intuisi, penurunan kalkulus jernih, soal bertingkat.*
2. **Mikrajuddin, A. (2016).** *Fisika Dasar 1*. Bandung: ITB. — *Runtut berbahasa Indonesia, jembatan kalkulus & notasi TPB/S1 Indonesia.*
3. **Giancoli, D. C. (2005).** *Physics: Principles with Applications* (Vol. 1). Pearson. — *Analogi sehari-hari (Feynman) & pertanyaan konseptual.*
4. **Jewett, J. W., & Serway, R. (2008).** *Physics for Scientists and Engineers with Modern Physics*. — *Diagram vektor/FBD tajam & analisis terstruktur.*
5. **Satriawan, M. (2012).** *Fisika Dasar*. Departemen Fisika, UGM. — *Definisi padat & soal standar kuliah Indonesia.*
6. **Halliday, Resnick, & Walker (2010).** *Fisika Dasar Edisi 7 Jilid 2*. Jakarta: Erlangga. — *Rujukan Fisika Dasar 2 berbahasa Indonesia.*

Format tag `.ref-badge`: `📚 Ref: PPT Materi Kuliah`, `📚 Ref: Halliday, Resnick & Walker (Ed. 10, Bab X)`, `📚 Ref: Mikrajuddin Abdullah (ITB, 2016, Bab X)`, atau `📚 Ref: Slide Kuliah & Halliday Ed. 10`.

---

## 🧩 Blueprint HTML, KaTeX & SVG Siap Pakai

### Penamaan File & `<head>` Wajib (dari subfolder `<mapel>/<nomor>-<slug>.html`)
- Lokasi file: `fisika/01-nama-bab.html`, `matematika/01-nama-bab.html`, atau `lainnya/01-nama-bab.html`.
- Template `<head>`:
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
- **Toolbar & Banner Offline**:
  `nav.note-toolbar` > `.toolbar-inner` > `.toolbar-group` (`a.toolbar-btn[href="../index.html"]` "← Rak Buku", `select#toc-jump.toolbar-select`) + `.toolbar-group` (`button#btn-toggle-all-cues.toolbar-btn`, `button#btn-toggle-grid.toolbar-btn`, `button#btn-print-pdf.toolbar-btn.is-primary`), diikuti `div#offline-math-banner.offline-math-banner`.
- **Kertas & Header**:
  `main.note-shell` > `article.note-sheet.has-dot-grid` > `header.note-header` (`.header-top-row` berisi `.badge-group` [`span.subject-badge.is-fisika|is-matematika|is-lainnya`, `span.chapter-badge`] & `span.header-refs`; `h1.note-title`; `p.note-subtitle`; `div.color-legend` dengan 6 `span.legend-pill.is-teal|is-rose|is-violet|is-amber|is-emerald|is-sky`).
- **Daftar Subbab (`div.subbab-list`)**: tiap subbab memakai `<section class="subbab-row" id="subbab-1" data-subbab="1.1 Judul">`:
  - **Kolom Kiri (`.col-content`)**:
    - `.subbab-heading` > `span.subbab-num` (atau `.is-emerald`) + `h2`
    - `.card-feynman`: `.card-eyebrow` + paragraf analogi.
    - `.card-formula`: `.card-eyebrow` + `.formula-grid` (atau `.formula-grid.is-single`) berisi `.formula-item` (`.formula-math` + `p.formula-caption`) + `.symbol-legend` (berisi `.symbol-legend-title` & `.symbol-chip` untuk lambang baru + satuan pada kemunculan pertama di bab ini):
      ```html
      <div class="symbol-legend"><span class="symbol-legend-title">📌 Keterangan Lambang:</span><span class="symbol-chip">\(q\) = muatan (\(\text{C}\))</span></div>
      ```
    - `figure.card-visual`: `.visual-header` + `<img class="local-figure-img" src="images/..." alt="..." />` (opsi utama dari materi/sumber lain) atau `svg.svg-diagram` + `<figcaption>` (wajib penjelasan).
    - `.card-derivation`:
      ```html
      <div class="card-derivation">
        <div class="card-eyebrow"><span>🌳 Peta Turunan: Rantai Besaran &amp; Cabang Rumus</span><span class="card-tag">Induk → Bawahnya</span></div>
        <div class="deriv-chain">
          <div class="chain-node"><span class="chain-label">Besaran 1</span><span class="chain-sym">\(x(t)\)</span></div>
          <div class="chain-link">
            <span class="chain-op is-diff">→ turunkan \(d/dt\)</span>
            <span class="chain-op is-int">← integralkan \(\int dt\)</span>
          </div>
          <div class="chain-node"><span class="chain-label">Besaran 2</span><span class="chain-sym">\(v(t)\)</span></div>
        </div>
        <div class="formula-tree">
          <div class="tree-root"><span class="tree-badge">🌱 Rumus Induk</span><span class="tree-root-math">\( ... \)</span></div>
          <div class="tree-branches">
            <div class="tree-branch is-teal"><!-- atau is-violet / is-rose -->
              <div class="branch-head"><span class="branch-title">1. Nama Kasus</span><span class="branch-cond">Syarat: \(...\)</span></div>
              <div class="branch-children">
                <div class="child-formula"><span class="child-math">\(...\)</span><span class="child-note">penjelasan singkat</span></div>
              </div>
              <div class="branch-sub">
                <span class="sub-label">↳ Turunan Khusus di Bawahnya:</span>
                <div class="sub-pills"><span class="sub-pill"><strong>Sub-kasus</strong>: \(...\)</span></div>
              </div>
            </div>
          </div>
        </div>
        <ol class="step-list"><li class="step-item"><span class="step-num">1</span><div class="step-body">...<div class="math-block">\[ ... \]</div></div></li></ol>
        <div class="condition-box"><strong>⚠️ Syarat Wajib (Batas Pakai):</strong> ...</div>
      </div>
      ```
    - `.card-example`: `.card-eyebrow` (judul + `span.ref-badge`) + `.example-problem` (`<p>` soal + `<figure class="example-visual">` berisi `<img class="local-figure-img" ...>` dari screenshot/sumber lain atau SVG ringkas bila gambar tidak tersedia, wajib ada `<figcaption>` penjelasan) + `.solution-steps` (akhiri dengan `span.sanity-check`) — **wajib langsung diletakkan di akhir setiap subbab berumus sebelum masuk subbab berikutnya**; lambang yang sudah dijelaskan sebelumnya di bab yang sama **tidak diulang**.
    - `.card-qa` (wajib 2 bagian):
      ```html
      <div class="card-qa">
        <div class="card-eyebrow"><span>💬 Pojok Diskusi &amp; Q&amp;A Saya</span><span class="card-tag">Living Q&amp;A · 2 Bagian</span></div>
        <div class="qa-split">
          <div class="qa-group is-konsep">
            <div class="qa-group-head"><span class="qa-group-title">💡 Pengertian &amp; Konsep</span><span class="qa-group-badge">Kenapa &amp; Makna</span></div>
            <div class="qa-list"><div class="qa-item"><p class="qa-question">🙋 ...</p><div class="qa-answer"><p><strong>💡 ...</strong></p></div></div></div>
          </div>
          <div class="qa-group is-kasus">
            <div class="qa-group-head"><span class="qa-group-title">🧮 Soal Hitungan &amp; Kasus Nyata</span><span class="qa-group-badge">Kasus &amp; Hitungan</span></div>
            <div class="qa-list"><p class="qa-empty">Belum ada Q&amp;A kasus/hitungan.</p></div>
          </div>
        </div>
      </div>
      ```
  - **Kolom Kanan (`aside.col-cornell`)**:
    - `.cornell-header` + 2–4 `article.cornell-cue`:
      ```html
      <article class="cornell-cue">
        <button type="button" class="cue-trigger" aria-expanded="false">
          <div class="cue-meta"><span class="cue-badge is-logika">LOGIKA RUMUS</span><p class="cue-question">Pertanyaan?</p></div>
          <span class="cue-chevron" aria-hidden="true">▼</span>
        </button>
        <div class="cue-answer"><p><strong>Inti Jawaban:</strong> ...</p></div>
      </article>
      ```
      Varian `.cue-badge`: `is-logika`, `is-jebakan`, `is-intuisi`, `is-aplikasi`, `is-qa`.
    - Penutup kolom kanan: `div.cornell-keywords`.
- **Footer Kesimpulan**: `footer.note-summary` > `.summary-title-row` (`span.summary-pill`) + `.summary-grid` (3 `div.summary-card.is-teal|is-violet|is-rose`).

### Aturan KaTeX & Visual (Gambar Lokal / SVG)
- **Selalu** pakai `\(...\)` (inline) dan `\[...\]` (display) — jangan pakai `$` mentah; tulis `<` / `>` di rumus sebagai `\lt` / `\gt`.
- **Gambar / Screenshot (Prioritas Utama)**: ekstrak/simpan gambar dari materi user atau sumber lain ke `<mapel>/images/` dan selalu sertai `<figcaption>` / uraian penjelasan agar hemat token serta sesuai kurikulum.
- **SVG (Jika Gambar Tidak Tersedia)**: gunakan `viewBox="0 0 580 230"` + `class="svg-diagram"` tanpa atribut pixel tetap; ID `<marker id="...">` wajib unik per SVG (mis. `arrow-bab2-1`); buat ringkas dan beri jarak label aman agar tidak bertumpuk.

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
