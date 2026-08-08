# 🎨 Design System: PlanList (Anti-AI Slop)

## 1. Filosofi Desain

- **Fungsi di atas Estetika Palsu:** Tidak ada animasi melayang yang lambat, tidak ada efek blur (kaca), tidak ada gradasi kosmik.
- **Bertekstur & Taktil:** UI harus terasa seperti alat tulis, papan klip (_clipboard_), atau dokumen fisik.
- **Ketegasan Visual:** Batas antar elemen harus jelas. Kita menggunakan garis tepi (_border_) yang solid, bukan bayangan (_shadow_) yang memudar.

---

## 2. Palet Warna (Earthy & Solid)

Hindari warna-warna neon bawaan _template_. Kita gunakan warna yang mengingatkan pada kertas, tinta, dan stabilo.

- **Background Utama (Paper):** `#F4F2EE` (Putih tulang/krem terang, sangat nyaman di mata, tidak putih menyilaukan).
- **Background Kartu/Elemen:** `#FFFFFF` (Putih bersih murni untuk kontras dengan _background_ utama).
- **Teks & Garis Tepi (Ink):** `#1A1A1A` (Hitam pekat namun tidak 100% hitam, mengurangi kelelahan mata).
- **Warna Aksen (Highlighter/Action):** `#F2542D` (Merah Bata/Terracotta) atau `#2563EB` (Biru Tinta). _Gunakan warna ini hanya untuk tombol utama atau progress bar._
- **Warna Peringatan/Error:** `#D91E18` (Merah klasik).
- **Warna Sukses:** `#059669` (Hijau daun solid).

---

## 3. Tipografi (Karakter & Keterbacaan)

Tinggalkan _Inter_ atau _Roboto_. Kita butuh kombinasi _font_ yang memiliki kepribadian namun tetap sangat terbaca untuk daftar barang.

- **Heading/Judul Proyek (Primary Font):** **[Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque)** atau **[Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk)**.
- _Karakteristik:_ Tegas, sedikit _quirky_, tebal, sangat cocok untuk angka budget dan judul proyek.

- **Body/Teks Daftar Barang (Secondary Font):** **[DM Sans](https://fonts.google.com/specimen/DM+Sans)** atau **[Satoshi](https://www.fontshare.com/fonts/satoshi)**.
- _Karakteristik:_ Bersih, modern, dan angka-angkanya memiliki _kerning_ yang bagus untuk harga (tabel).

---

## 4. Gaya Komponen UI (The "Anti-Slop" Rules)

### A. Kartu & Kontainer (Cards)

- **Aturan:** TIDAK ADA _soft drop shadow_.
- **Style:** Background `#FFFFFF`, dengan _border_ solid 1px atau 2px berwarna `#1A1A1A`.
- **Opsi (Neo-Brutalist Shadow):** Jika ingin ada efek terangkat, gunakan _hard shadow_.
- _CSS:_ `box-shadow: 4px 4px 0px #1A1A1A;`
- Ini membuat kartu terlihat seperti _sticker_ atau kertas yang ditempel, sangat humanis.

### B. Tombol (Buttons)

- **Primary Button:** Background aksen (`#F2542D`), teks putih, _border_ hitam 2px, sudut sedikit melengkung tapi tidak bulat sempurna (contoh: `border-radius: 4px` atau `rounded-md` di Tailwind).
- **Secondary/Ghost Button:** Background transparan, teks hitam, _border_ hitam 2px.
- **Hover State:** Tombol tidak berubah menjadi transparan perlahan, melainkan bergerak sedikit (_translate-y_) atau _hard shadow_-nya menghilang (terasa seperti ditekan ke dalam).

### C. Input Field (Form Harga & Link)

- Tinggi yang cukup (misal 48px).
- _Border_ bawah saja (_underline_) atau _border_ solid kotak.
- **Focus State:** _Border_ berubah menjadi lebih tebal (2px) dan berwarna hitam pekat. Tanpa _ring_ (cincin pendar) biru generik bawaan _browser_.

### D. Progress Bar (Anggaran)

- Desain blok/strip tebal. Pisahkan visual antara "Terpakai" dan "Sisa" dengan garis tegas, bukan gradasi halus.

---

## 5. Ilustrasi & Ikonografi

- **LARANGAN KERAS:** Jangan gunakan ilustrasi 3D manusia tanpa wajah berwarna ungu/biru (Corporate Memphis) atau vektor _isometric_ generik. Ini adalah sumber utama tampilan "AI Slop".
- **Ikon:** Gunakan ikon berbasis garis yang tegas dan konsisten. Rekomendasi: **[Lucide Icons](https://lucide.dev/)** atau **[Phosphor Icons](https://phosphoricons.com/)** (pilih varian _Bold_ atau _Duotone_).
- **Empty State (Jika daftar barang kosong):** Daripada ilustrasi vektor generik, gunakan tipografi tebal.
- _Contoh Teks:_ "Daftar ini masih kosong. Mulai tempel link barang pertama Anda." (Disertai _background_ pola titik/grid halus).

---

## 6. Layout & Spacing

- Gunakan struktur grid yang kaku (seperti _spreadsheet_ atau daftar belanja).
- Beri ruang kosong (_white space_) yang luas antar proyek agar mata pengguna bisa bernapas, jangan padatkan semuanya di tengah layar.
- Untuk daftar barang, gunakan format _List_ vertikal yang rapat (seperti struk belanja) dengan gambar berukuran kecil berbentuk bujur sangkar (aspek rasio 1:1) di sebelah kiri.

---

## 7. Micro-Interactions (Pergerakan)

- _Durasi Singkat:_ Animasi harus terasa instan dan _snappy_ (100ms - 200ms).
- Jika menghapus barang dari daftar, jangan buat barangnya perlahan menghilang. Buat _slide out_ dengan cepat agar pengguna merasa alurnya cepat dan efisien.

---

### Cara Mengimplementasikan di Tailwind CSS (Contoh Cepat)

Jika Anda menggunakan Tailwind, Anda bisa membuat desain "anti-slop" ini hanya dengan memanipulasi _utility classes_.

**Contoh Tombol Primary:**
`className="bg-[#F2542D] text-white border-2 border-[#1A1A1A] font-bold py-2 px-4 rounded-md shadow-[4px_4px_0px_#1A1A1A] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all"`

**Contoh Input Field:**
`className="bg-[#F4F2EE] border-2 border-[#1A1A1A] text-[#1A1A1A] px-4 py-2 rounded-none focus:outline-none focus:ring-0 focus:bg-white"`
