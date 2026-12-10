# Daftar Referensi Pustaka Fisika Dasar

Daftar buku di bawah ini disadur langsung dari referensi utama yang ditetapkan untuk workspace **Kita Balas di Fisika**. Setiap subbab yang memperkenalkan rumus baru **langsung diikuti 1–2 contoh soal strategis** sebelum masuk ke subbab berikutnya — soalnya dapat diambil dari **PPT / file materi kuliah user** atau **6 buku referensi** di bawah ini (melatih logika, bukan soal hafalan berulang).

---

## 6 Buku Referensi Utama

1. **Halliday, D., Resnick, R., & Walker, J. (2013).** *Fundamentals of Physics* (10th ed.). John Wiley & Sons.
2. **Mikrajuddin, A. (2016).** *Fisika Dasar 1*. Bandung: Institut Teknologi Bandung.
3. **Giancoli, D. C. (2005).** *Physics: Principles with Applications* (Vol. 1). Pearson Educación.
4. **Jewett, J. W., & Serway, R. (2008).** *Physics for Scientists and Engineers with Modern Physics*. Vectors, 1(2).
5. **Satriawan, M. (2012).** *Fisika Dasar*. Departemen Fisika, UGM.
6. **David Halliday, Robert Resnick, Jearl Walker (2010).** *Fisika Dasar Edisi 7 Jilid 2*. Jakarta: Erlangga.

---

## Peta Keunggulan Tiap Buku (Cara Menggunakannya dalam Rangkuman)

| No | Referensi Singkat (untuk `.ref-badge`) | Fokus & Kekuatan Utama | Paling Pas Dipakai Untuk |
| :---: | :--- | :--- | :--- |
| 1 | `Halliday Ed. 10` | Bagian *Checkpoint* yang menguji intuisi sebelum berhitung, plus soal bertingkat konseptual–kalkulus. | Contoh soal penjebak logika & konsep inti Fisika Dasar 1–2. |
| 2 | `Mikrajuddin ITB` | Bahasa Indonesia sangat runtut, detail langkah matematika tidak dilompati, relevan dengan kuliah TPB/S1 Indonesia. | Jembatan kalkulus dari rumus dasar ke turunan & notasi vektor kuliah Indonesia. |
| 3 | `Giancoli Vol. 1` | Kaya fenomena kehidupan sehari-hari dan pertanyaan konseptual kualitatif (*MisConceptual Questions*). | Bahan **Intuisi Feynman**, analogi sehari-hari, dan **Pemantik Cornell**. |
| 4 | `Serway & Jewett` | Metode penyelesaian sistematis (*Conceptualize → Categorize → Analyze → Finalize*) dan diagram vektor tajam. | Diagram Benda Bebas (*Free Body Diagram*), analisis gaya/energi multi-tahap. |
| 5 | `Satriawan UGM` | Padat, ringkas, langsung ke esensi definisi dan soal standar kuliah Fisika Dasar di Indonesia. | Pengecekan ulang definisi inti dan penyederhanaan contoh soal aljabar-kalkulus. |
| 6 | `Halliday Ed. 7 Jilid 2` | Edisi berbahasa Indonesia untuk topik lanjutan (Gelombang, Termodinamika lanjutan, Listrik, Magnet, Optik, Fisika Modern). | Rujukan istilah baku bahasa Indonesia & contoh soal Fisika Dasar 2. |

---

## Aturan Sitasi di Catatan HTML

- Di header bab (`.header-refs`), cantumkan minimal 2–3 buku yang paling banyak dirujuk untuk bab tersebut.
- **Prioritas Soal Bergambar (Fisika):** Utamakan memilih contoh soal bertipe ujian yang memiliki gambar skematis (muatan & titik uji, balok/bidang miring, rangkaian, grafik, vektor) di `<figure class="example-visual">` pada `.example-problem` — boleh memakai screenshot/ekstrak gambar langsung dari materi user atau sumber lain yang sesuai kurikulum ke `<mapel>/images/` (wajib disertai penjelasan agar hemat token), dan baru membuat SVG ringkas bila gambar tidak tersedia. Kecuali untuk konsep yang sangat dasar dan memang tidak memerlukan gambar.
- **Keterangan Lambang & Satuan:** Jelaskan setiap lambang + satuannya lewat `.symbol-legend` saat pertama kali muncul di suatu bab; jika lambang yang sama muncul lagi di rumus/soal berikutnya dalam bab yang sama, tidak perlu diulang.
- Di setiap kartu `.card-example` (langsung diletakkan di akhir setiap subbab berumus sebelum subbab berikutnya), sertakan `.ref-badge` dengan format jelas, misalnya:
  - `📚 Ref: PPT Materi Kuliah`
  - `📚 Ref: Halliday, Resnick & Walker (Ed. 10, Bab 2)`
  - `📚 Ref: Mikrajuddin Abdullah (ITB, 2016, Bab 3)`
  - `📚 Adaptasi Konsep: Giancoli (2005) & Serway (2008)`
- Untuk **Matematika** atau **Pelajaran Lainnya**, gunakan format `.ref-badge` yang sama dengan mencantumkan PPT materi kuliah atau buku teks resmi mata pelajaran tersebut.
