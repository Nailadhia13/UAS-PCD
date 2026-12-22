# Aplikasi Pengolahan Citra Digital (UAS PCD)

Aplikasi **Pengolahan Citra Digital (PCD)** berbasis web yang dibangun secara mandiri menggunakan **HTML5, CSS3, dan Vanilla JavaScript (Canvas API)** tanpa library pengolahan citra eksternal. Proyek ini disusun untuk memenuhi Ujian Akhir Semester (UAS) mata kuliah Pengolahan Citra Digital, lengkap dengan fitur wajib, fitur pilihan, fitur bonus, serta video penjelasan teori, metode, dan analisis.

## 👤 Identitas Mahasiswa
* **Nama:** Nailadhia Martafani
* **NPM:** [Isi NPM Lengkap — akhiran 7]
* **Kelas:** Ilmu Komputer B

## 🌐 Live Demo & Video Penjelasan
* **Live Demo (Vercel):** [https://uas-pcd-zeta.vercel.app/](https://uas-pcd-zeta.vercel.app/)
* **Video Penjelasan & Demo:** [Tonton Video di Sini](LINK_VIDEO_DI_SINI)

---

## ✨ Fitur Aplikasi

### A. Fitur Wajib
1. **Konversi Warna**
   * RGB ke Grayscale (`Gray = 0,299R + 0,587G + 0,114B`)
   * RGB ke Biner (Thresholding)
   * RGB ke HSV (dipetakan ke kanal `R=H, G=S, B=V`)
   * RGB ke YCbCr (dipetakan ke kanal `R=Y, G=Cb, B=Cr`)
2. **Operasi Piksel**
   * **Aritmetika (Citra A & B):** Penjumlahan, Pengurangan, Perkalian, dan Pembagian
   * **Logika (per-bit):** AND, OR, XOR, dan NOT
   * **Intensitas:** Brightness, Contrast, dan Image Negative
   * **Ambang (Thresholding):** Global Thresholding dan Adaptive Thresholding (dioptimasi dengan *Integral Image*)
3. **Histogram Citra**
   * **Analisis Histogram:** Histogram Grayscale, Histogram RGB, dan Histogram Normalisasi (`p(r)`)
   * **Pengolahan Histogram:** Histogram Stretching (per kanal RGB) dan Histogram Matching / Specification (berbasis CDF grayscale)
4. **Transformasi Geometri** (*Inverse Mapping* — bebas lubang)
   * Translasi, Rotasi, Scaling, dan Flipping (Horizontal/Vertikal)

### B. Fitur Pilihan (NPM Akhir: 7 — Perbaikan Citra)
* **Perbaikan Ketajaman:** Perbandingan **Unsharp Masking** (`k = 1`) vs **High-Boost Filtering** (`k > 1`, rentang `1,1 – 4,0`)
* Menggunakan Mean Filter sebagai citra *blur* (`g = f + k(f - blur)`)
* Dilengkapi metrik evaluasi otomatis: **Skor Ketajaman** (rata-rata `|Laplacian|`) dan persentase **Nilai Terpotong (Clipping %)**

### C. Fitur Bonus (Pemampatan Citra)
* **Lossy:**
  * **JPEG:** Kompresi bawaan Canvas API dengan metrik ukuran file, rasio kompresi, dan **PSNR (dB)**
  * **DCT + Kuantisasi:** Blok `8×8`, transformasi DCT, kuantisasi matriks standar JPEG, serta perhitungan persentase koefisien bukan nol dan PSNR
* **Lossless:**
  * **Run-Length Encoding (RLE):** Pengkodean pasangan `(jumlah, nilai)` beserta verifikasi decode
  * **Huffman Coding:** Pengkodean bit berbasis pohon frekuensi, *bit-packing* ke byte, dan verifikasi decode bit demi bit (100% identik dengan asli)

---

## 📁 Struktur Program
```text
UAS-PCD/
├── index.html     # Struktur antarmuka (unggah gambar, kanvas, slider, histogram)
├── style.css      # Tata letak responsif berbasis CSS Grid
├── dasar.js       # Core engine (manipulasi piksel, geometri, konvolusi, histogram, kompresi)
├── fitur.js       # Implementasi rumus tiap fitur & konfigurasi daftar fitur (array F)
└── tampilan.js    # Penghubung UI, penggambaran histogram, resize otomatis (maks 480px), dan event
