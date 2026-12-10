---
name: buat-rangkuman
description: >-
  Gunakan skill ini setiap kali membuat rangkuman materi baru (Fisika, Matematika, atau pelajaran lainnya)
  atau saat mencatat pertanyaan diskusi (Living Q&A) ke dalam file rangkuman HTML yang sudah ada di workspace ini.
---

# Runbook Pembuatan & Pemeliharaan Rangkuman (Feynman + Cornell)

Ikuti prosedur ini setiap kali membuat bab baru atau memperbarui Q&A pada bab yang sudah ada.

## 1. Penamaan File & Jalur Relatif

- **Lokasi file bab**:
  - Fisika: `fisika/01-nama-bab.html` (contoh: `fisika/02-kinematika-gerak-lurus.html`)
  - Matematika: `matematika/01-nama-bab.html`
  - Pelajaran Lainnya: `lainnya/01-nama-bab.html`
- **Gambar lokal analogi/fenomena** (jika perlu di luar SVG): simpan di `<mapel>/images/` dan panggil dengan `images/nama-gambar.png`.
- **Jalur relatif wajib** di dalam file bab (`<mapel>/<file>.html`):
  - CSS: `<link rel="stylesheet" href="../assets/css/note-theme.css" />`
  - JS: `<script defer src="../assets/js/note-interactive.js"></script>`
  - Link kembali ke Rak Buku: `<a href="../index.html" class="toolbar-btn">← Rak Buku</a>`
- **KaTeX CDN Online &amp; Privasi Pencarian** (salin persis di `<head>`):
  ```html
  <meta name="robots" content="noindex, nofollow" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>
  ```

---

## 2. Struktur HTML Standar Setiap Catatan

Gunakan `templates/template-catatan.html` sebagai acuan kerangka. Elemen wajibnya:

1. **Toolbar Atas (`.note-toolbar`)**:
   - Link kembali ke `../index.html`
   - Dropdown `#toc-jump` (diisi otomatis oleh JS dari `section.subbab-row[data-subbab]`)
   - Tombol `#btn-toggle-all-cues` (Buka/Tutup Semua Jawaban Cornell)
   - Tombol `#btn-toggle-grid` (Toggle Dot-Grid Kertas)
   - Tombol `#btn-print-pdf` (Cetak / Simpan PDF)
2. **Banner Fallback Offline (`.offline-math-banner`)**: diletakkan di bawah toolbar agar muncul otomatis jika CDN KaTeX tidak bisa dimuat.
3. **Header Bab (`.note-header`)**:
   - Badge mata pelajaran (`.subject-badge.is-fisika`, `.is-matematika`, atau `.is-lainnya`) + badge bab (`.chapter-badge`) + referensi buku (`.header-refs`)
   - Judul `<h1>` + ringkasan tujuan 1–2 kalimat (`.note-subtitle`)
   - Legenda 6 kode warna (`.color-legend`)
4. **Baris Subbab 2-Kolom (`<section class="subbab-row" id="subbab-X" data-subbab="X.Y Judul">`)**:
   - **Kolom Kiri (`.col-content`)**:
     - Header subbab: `<div class="subbab-heading"><span class="subbab-num">2.1</span><h2>...</h2></div>`
     - **Teal** `.card-feynman`: Intuisi Feynman / analogi sederhana.
     - **Coral** `.card-formula`: Rumus Dasar (`.formula-grid` berisi `.formula-item` dengan makna fisis tiap simbol).
     - **Putih** `.card-visual`: Diagram SVG presisi atau gambar lokal dengan `<figcaption>`.
     - **Violet** `.card-derivation`: Peta Turunan wajib berisi:
       1. **`.deriv-chain`**: rantai hubungan turunan (`→ d/dt`) ↔ integral (`← ∫ dt`) antar-besaran (misal `x(t)` ↔ `v(t)` ↔ `a(t)`).
       2. **`.formula-tree`**: pohon cabang dari `.tree-root` (Rumus Induk) menuju `.tree-branches` berisi `.tree-branch` (misal GLB, GLBB, Kasus Umum), daftar `.child-formula` di bawahnya, serta `.branch-sub` untuk sub-kasus khusus (misal Jatuh Bebas di bawah GLBB).
       3. **`.step-list`** + **`.condition-box`**: ringkasan logika jembatan kalkulus dan batas pakai.
       Contoh snippet `.deriv-chain` & `.formula-tree`:
       ```html
       <div class="deriv-chain">
         <div class="chain-node"><span class="chain-label">Posisi</span><span class="chain-sym">\(x(t)\)</span></div>
         <div class="chain-link">
           <span class="chain-op is-diff">→ turunkan \(d/dt\)</span>
           <span class="chain-op is-int">← integralkan \(\int dt\)</span>
         </div>
         <div class="chain-node"><span class="chain-label">Kecepatan</span><span class="chain-sym">\(v(t)\)</span></div>
       </div>
       <div class="formula-tree">
         <div class="tree-root"><span class="tree-badge">🌱 Rumus Induk</span><span class="tree-root-math">\(v = \frac{dx}{dt}\)</span></div>
         <div class="tree-branches">
           <div class="tree-branch is-teal">
             <div class="branch-head"><span class="branch-title">1. GLB</span><span class="branch-cond">Syarat: \(a = 0\)</span></div>
             <div class="branch-children">
               <div class="child-formula"><span class="child-math">\(\Delta x = vt\)</span><span class="child-note">luas persegi panjang</span></div>
             </div>
             <div class="branch-sub">
               <span class="sub-label">↳ Turunan Khusus di Bawahnya:</span>
               <div class="sub-pills"><span class="sub-pill">...</span></div>
             </div>
           </div>
         </div>
       </div>
       ```
     - **Emerald** `.card-example`: 1–3 contoh soal efisien dari buku referensi (`.ref-badge` wajib diisi; gunakan alur logika + *sanity check*, bukan sekadar substitusi angka).
     - **Sky** `.card-qa`: **Pojok Diskusi & Q&A Saya** (`.qa-list` berisi `.qa-item` -> `.qa-question` & `.qa-answer`). Boleh diletakkan di subbab terakhir atau di subbab yang paling relevan.
   - **Kolom Kanan (`.col-cornell`)**:
     - Header kolom: `.cornell-header`
     - 2–4 kartu `.cornell-cue`:
       ```html
       <article class="cornell-cue">
         <button type="button" class="cue-trigger" aria-expanded="false">
           <div class="cue-meta">
             <span class="cue-badge is-logika">LOGIKA RUMUS</span>
             <p class="cue-question">Pertanyaan pemantik?</p>
           </div>
           <span class="cue-chevron" aria-hidden="true">▼</span>
         </button>
         <div class="cue-answer">
           <p><strong>Inti Jawaban:</strong> Penjelasan singkat &amp; tajam.</p>
         </div>
       </article>
       ```
       Varian `.cue-badge` yang tersedia: `is-logika`, `is-jebakan`, `is-intuisi`, `is-aplikasi`, `is-qa`.
     - Di akhir kolom kanan tiap subbab, sertakan kotak ringkas `.cornell-keywords` berisi kata kunci ingatan.
5. **Footer Kesimpulan (`.note-summary`)**:
   - Grid 3 `.summary-card`: *1. Akar Konsep*, *2. Alur Logika*, *3. Batas Pakai / Jebakan*.

---

## 3. Pedoman Penulisan KaTeX & SVG Presisi

### KaTeX
- **Selalu** gunakan `\( ... \)` untuk rumus inline dan `\[ ... \]` untuk rumus display agar karakter `$` biasa (jika muncul dalam teks) tidak memicu parsing matematika yang salah.
- Pastikan operator HTML seperti `<` dan `>` di dalam rumus ditulis aman (`\lt`, `\gt` atau di luar tag HTML yang rancu).
- Contoh:
  ```html
  <div class="math-block">\[ \Delta x = \int_0^t (v_0 + at)\,dt = v_0 t + \frac{1}{2}at^2 \]</div>
  ```

### SVG Diagram Fisika
- Gunakan `viewBox="0 0 580 230"` (atau rasio sebanding yang proporsional) dan `class="svg-diagram"` tanpa ukuran `width`/`height` piksel kaku agar responsif di layar maupun PDF A4.
- Definisikan `<defs><marker id="...">...</marker></defs>` dengan ID **unik** per diagram (misal `arrow-2-1`) supaya tidak bentrok saat ada beberapa SVG dalam 1 halaman.
- Gunakan palet warna konsisten dengan 6 warna semantik (`#0f766e` teal, `#be123c` rose, `#6d28d9` violet, `#334155` slate untuk sumbu/benda) dan pastikan ada jarak aman antar label teks agar tidak pernah bertumpuk.

---

## 4. Prosedur *Living Q&A* (Menambahkan Hasil Tanya-Jawab User)

Ketika user bertanya atau mendiskusikan suatu konsep terkait bab yang sudah ada:
1. Jawab dulu dengan jelas di chat menggunakan gaya Feynman.
2. Buka file HTML bab terkait, cari blok `.card-qa` -> `.qa-list` (jika belum ada di subbab terkait, tambahkan `.card-qa` di subbab yang paling sesuai).
3. Tambahkan item baru:
   ```html
   <div class="qa-item">
     <p class="qa-question">🙋 Pertanyaanku: "..."</p>
     <div class="qa-answer">
       <p><strong>💡 Pencerahan Feynman:</strong> ...</p>
     </div>
   </div>
   ```
4. Jika pertanyaan menyentuh jebakan konsep atau logika penting, tambahkan **1 kartu `.cornell-cue`** baru di `.col-cornell` subbab tersebut dengan `<span class="cue-badge is-qa">DARI Q&amp;A</span>`.
5. Update angka `qaCount` dan `updatedAt` untuk entri bab tersebut di `data/catalog.js`.

---

## 5. Registrasi ke `data/catalog.js`

Setiap membuat bab baru, tambahkan objek entri ke array `window.STUDY_CATALOG` di `data/catalog.js`:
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
*Penting:* Jangan pernah ubah `data/catalog.js` menjadi `.json` yang dimuat pakai `fetch()`, karena `index.html` harus selalu bisa dibuka langsung lewat `file:///` (double-click di Windows) tanpa error CORS.

---

## 6. Checklist Verifikasi Cepat Sebelum Melapor ke User
1. Jalur CSS/JS (`../assets/...`) dan tautan ke `../index.html` sudah benar.
2. Semua file bab baru menyertakan `<meta name="robots" content="noindex, nofollow" />`.
3. Semua rumus memakai `\(...\)` atau `\[...\]` tanpa tag kurung rusak.
4. Diagram SVG memiliki ID `<marker>` unik dan teks tidak bertumpuk.
5. Setiap blok `.card-derivation` memiliki peta rantai besaran (`.deriv-chain`) dan/atau pohon cabang rumus dari induk ke bawahnya (`.formula-tree`) yang jelas.
6. Setiap `section.subbab-row` punya kolom kiri dan kolom kanan Cornell (`.col-cornell`).
7. Untuk Fisika, contoh soal berjumlah 1–3 buah dan mencantumkan sumber dari `references/daftar-referensi-fisika.md`.
8. Entri `data/catalog.js` sudah ditambahkan atau diperbarui `qaCount`-nya, serta dicek bebas syntax error.

---

## 7. Sinkronisasi ke GitHub Pages (Web Online 24 Jam)

Workspace ini terhubung ke GitHub Pages pada remote `origin` branch `main`.
- Jika user meminta update web online (atau setelah bab baru / Living Q&A selesai diverifikasi), jalankan:
  ```powershell
  git add .
  git commit -m "Update rangkuman: <judul-singkat>"
  git push origin main
  ```
- Catatan: Di Windows, pastikan `git` terbaca di PATH sesi terminal; jika perlu, refresh PATH dari registry terlebih dahulu.
