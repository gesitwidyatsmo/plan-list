# 📄 Product Requirements Document (PRD): PlanList (Aplikasi Perencana Belanja Universal)

## 1. Ringkasan Proyek

**PlanList** adalah aplikasi pengelola anggaran dan daftar belanja serbaguna berbasis web. Aplikasi ini membantu pengguna menyatukan link produk dari berbagai e-commerce (Shopee, Tokopedia, dll) ke dalam satu tempat untuk merencanakan berbagai proyek, seperti renovasi rumah, dekorasi kamar, merakit PC, hingga persiapan acara (ulang tahun/pernikahan). Sistem akan membantu menghitung akumulasi biaya dan melacak anggaran pengguna secara otomatis.

## 2. Latar Belakang & Masalah

- **Masalah:** Saat orang merencanakan proyek besar (misal: renovasi kamar atau persiapan pernikahan), mereka harus membandingkan dan membeli puluhan barang dari berbagai toko online. Menyimpan link di WhatsApp, Note, atau Excel sangat berantakan, sulit melacak total pengeluaran, dan gambar barang tidak bisa dilihat dalam sekali pandang.
- **Solusi:** Sebuah _dashboard_ visual di mana pengguna cukup menempelkan (_paste_) link produk. Aplikasi menarik gambar dan judul secara otomatis, sementara pengguna bisa mengelompokkan barang tersebut (misal: "Material Bangunan", "Furnitur", "Elektronik") dan memantau total anggaran di satu layar.

## 3. Target Pengguna

- Pemilik rumah (Renovasi, dekorasi, isi perabotan).
- _Event Planner_ atau individu (Persiapan pernikahan, pesta, liburan).
- Penghobi (Rakit PC, setup akuarium/aquascape, setup studio foto).
- UMKM (Membeli peralatan/inventaris toko baru).

## 4. Ruang Lingkup Fitur (Fase 1 - MVP)

- **Manajemen Proyek:**
- Membuat proyek baru dan menetapkan **Target Anggaran (Budget)** (Contoh: Proyek "Renovasi Kamar Mandi", Budget: Rp 5.000.000).

- **Pengelompokan (Kategori/Grup Barang):**
- Di dalam satu proyek, pengguna bisa membuat grup (Contoh Grup: "Keramik & Cat", "Sanitasi", "Aksesoris").

- **Smart Link Input (Semi-Otomatis):**
- _Paste_ URL marketplace -> Sistem melakukan _fetch_ data _Open Graph_ untuk menarik **Gambar Produk** dan **Nama Produk**.
- Input manual untuk: **Harga, Jumlah (Qty), dan Nama Toko**.

- **Kalkulasi & Monitoring Anggaran:**
- Menghitung total pengeluaran (Harga x Jumlah) secara _real-time_.
- _Visual Bar_ (Progress Bar) yang menunjukkan apakah total belanjaan masih di bawah atau sudah melebihi Target Anggaran.

- **Shareable Link (Kolaborasi):**
- Proyek bisa dibagikan via link agar pasangan, keluarga, atau klien bisa melihat daftar tersebut (_Read-Only_).

## 5. User Flow (Alur Pengguna)

1. **Buat Proyek:** Pengguna membuat proyek "Makeover Ruang Tamu" dengan budget Rp 10 Juta.
2. **Buat Kategori:** Pengguna membuat grup "Furnitur Utama" dan "Dekorasi Dinding".
3. **Tambah Barang:**

- Pengguna klik "Tambah Barang" di bawah grup "Furnitur Utama".
- _Paste_ link Sofa dari Tokopedia.
- Gambar dan nama Sofa muncul otomatis. Pengguna mengetik harga Rp 2.500.000 dan klik simpan.

4. **Monitoring:** Bar di bagian atas proyek menunjukkan: "Terpakai: Rp 2.500.000 / Sisa Budget: Rp 7.500.000".
5. **Share:** Pengguna membagikan link halaman tersebut ke pasangannya untuk meminta pendapat.

## 6. Rekomendasi Tech Stack

_(Sama dengan sebelumnya, sangat cocok untuk skala ini)_

- **Frontend:** Next.js (JSX) + Tailwind CSS.
- **Backend:** Node.js (Next.js API Routes).
- **Database:** Supabase .
- **Library:** `cheerio` (untuk menarik OG Tags/Gambar).

## 7. Desain Struktur Database (Relasional)

Ada penambahan tabel `Groups` (Kategori) dan kolom `target_budget`.

| Tabel        | Kolom           | Tipe Data | Deskripsi                                  |
| ------------ | --------------- | --------- | ------------------------------------------ |
| **Users**    | `id`            | UUID (PK) | ID unik pengguna                           |
|              | `email`         | String    | Email pengguna                             |
| **Projects** | `id`            | UUID (PK) | ID unik proyek                             |
|              | `user_id`       | UUID (FK) | Pemilik proyek                             |
|              | `title`         | String    | Nama (misal "Renovasi Dapur")              |
|              | `target_budget` | Decimal   | Anggaran maksimal yang disiapkan           |
| **Groups**   | `id`            | UUID (PK) | ID unik grup/kategori                      |
|              | `project_id`    | UUID (FK) | Relasi ke Projects                         |
|              | `name`          | String    | Nama grup (misal "Bahan Bangunan")         |
| **Items**    | `id`            | UUID (PK) | ID unik barang                             |
|              | `group_id`      | UUID (FK) | Relasi ke Groups (Kategori)                |
|              | `url`           | String    | Link asli marketplace                      |
|              | `name`          | String    | Nama barang                                |
|              | `image_url`     | String    | Link gambar produk                         |
|              | `store_name`    | String    | Nama toko (Manual input)                   |
|              | `price`         | Decimal   | Harga satuan (Manual input)                |
|              | `quantity`      | Integer   | Jumlah barang (Default: 1)                 |
|              | `is_bought`     | Boolean   | (Opsional) Ceklis jika barang sudah dibeli |

## 8. Roadmap Pengembangan (Masa Depan)

- **Versi 1.0:** Rilis fitur dasar (Proyek, Grup, Input Semi-Otomatis, Progress Bar Anggaran).
- **Versi 1.5:** Fitur _Template Proyek_. Menyediakan template instan untuk pemula (misal: Jika user pilih template "Kamar Bayi", otomatis dibuatkan grup "Pakaian", "Perabotan", "Perlengkapan Mandi").
- **Versi 2.0:** Ekstensi Browser & Integrasi API Scraping Berbayar untuk otomatisasi harga 100%.
- **Versi 2.5:** Fitur _Collaborative Editing_ (seperti Google Docs, pasangan bisa ikut menambah barang di daftar yang sama).

---
