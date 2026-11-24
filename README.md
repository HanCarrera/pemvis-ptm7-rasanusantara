# 🍜 RasaNusantara - Aplikasi Katalog & Pemesanan Makanan

> **Tugas Praktikum Pemrograman Visual (PTM 7)**  
> Dibangun menggunakan **React Native**, **Expo Router (File-based Routing)**, dan **TypeScript**.

---

## 📌 Deskripsi Proyek

**RasaNusantara** adalah aplikasi pemesanan makanan berbasis mobile & web yang mengimplementasikan arsitektur navigasi modern **Nested Navigation** menggunakan **Expo Router**. Aplikasi ini dilengkapi dengan manajemen *state* keranjang belanja global menggunakan **React Context API**, pencarian & filter data real-time, rute dinamis (*dynamic route*), serta simulasi checkout hingga penerbitan nota pesanan.

---

## ✨ Fitur Utama

1. **Nested Navigation Architecture**:
   - **Root Stack Navigator** (`app/_layout.tsx`): Menangani tumpukan layar utama, halaman Detail Makanan (`makanan/[id]`), dan Checkout.
   - **Bottom Tab Navigator** (`app/(tabs)/_layout.tsx`): 4 menu utama (Beranda, Katalog, Keranjang, Profil) lengkap dengan badge jumlah item keranjang secara real-time.
2. **Halaman Beranda (`app/(tabs)/index.tsx`)**:
   - Banner sambutan aplikasi.
   - Filter cepat kategori menu (*Horizontal Scrollable Chips*).
   - Daftar hidangan rekomendasi pilihan.
3. **Halaman Katalog (`app/(tabs)/katalog.tsx`)**:
   - Daftar menu menggunakan komponen efisien `FlatList`.
   - Input pencarian (*Search Bar*) interaktif dengan tombol bersihkan instan.
   - Filter multi-kategori (Makanan Utama, Minuman, Snack).
   - Tampilan *fallback* ketika menu tidak ditemukan.
4. **Halaman Detail Makanan (`app/makanan/[id].tsx`)**:
   - Rute dinamis berbasis parameter ID (`useLocalSearchParams`).
   - Foto hidangan resolusi tinggi, label kategori, harga, dan deskripsi lengkap.
   - Tombol "+ Tambah ke Keranjang" yang memicu notifikasi `Alert` interaktif.
5. **Halaman Keranjang Belanja (`app/(tabs)/keranjang.tsx`)**:
   - Pengelolaan jumlah pesanan (*increment/decrement qty*) secara reaktif.
   - Penghitungan otomatis Subtotal per item dan Total Pembayaran.
   - Tombol hapus item dari keranjang.
   - Tampilan keranjang kosong dengan tombol langsung menuju katalog.
6. **Halaman Checkout (`app/checkout.tsx`)**:
   - Alamat pengiriman dan ringkasan pesanan.
   - Generator nomor pesanan unik acak (`ORD-XXXXXX`).
   - Pembersihan otomatis keranjang setelah transaksi berhasil.
7. **Halaman Profil Pengguna (`app/(tabs)/profil.tsx`)**:
   - Identitas pengguna/mahasiswa dan bio singkat.
   - Pengaturan interaktif dengan `Switch` (notifikasi promo).
   - Informasi detail versi aplikasi.
8. **Halaman 404 Fallback (`app/+not-found.tsx`)**:
   - Penanganan rute tak valid dengan tombol kembali ke beranda.

---

## 📂 Struktur Direktori

```plaintext
ptm7/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx        # Konfigurasi Bottom Tab Navigator (4 menu utama)
│   │   ├── index.tsx          # Halaman Beranda (Rekomendasi & Kategori)
│   │   ├── katalog.tsx        # Halaman Katalog (FlatList, Pencarian & Filter)
│   │   ├── keranjang.tsx      # Halaman Keranjang (Qty, Subtotal, Total, Hapus)
│   │   └── profil.tsx         # Halaman Profil Pengguna & Info Aplikasi
│   ├── makanan/
│   │   └── [id].tsx           # Halaman Detail Makanan (Rute Dinamis)
│   ├── _layout.tsx            # Root Stack Navigator & CartProvider
│   ├── checkout.tsx           # Halaman Simulasi Checkout & Konfirmasi Pesanan
│   └── +not-found.tsx         # Halaman Fallback Rute Tidak Ditemukan
├── components/
│   └── FoodCard.tsx           # Komponen Kartu Makanan Reusable
├── constants/
│   └── theme.ts               # Palet Warna dan Nilai Spacing Tema
├── context/
│   └── CartContext.tsx        # Global State Keranjang Belanja (Context API)
├── data/
│   └── foods.ts               # Data 12 Menu Makanan & 6 Rekomendasi
├── types/
│   └── food.ts                # Definisi Tipe Data TypeScript
├── utils/
│   └── formatCurrency.ts      # Utilitas Formatter Rupiah (IDR)
├── .gitignore                 # Konfigurasi berkas yang diabaikan Git
├── app.json                   # Konfigurasi Expo Router
├── expo-env.d.ts              # Deklarasi lingkungan Expo TypeScript
├── package.json               # Konfigurasi dependensi dan scripts npm
├── tsconfig.json              # Konfigurasi TypeScript dan path mapping
├── DOKUMENTASI_TUGAS.md       # Teori dan jawaban akademik PTM 7
└── README.md                  # Dokumentasi proyek
```

---

## 🚀 Panduan Menjalankan Proyek

### 1. Masuk ke Direktori Proyek
```bash
cd "D:\Semester\Semester 5\Pemvislab\ptm7"
```

### 2. Instalasi Dependensi
```bash
npm install
```

### 3. Menjalankan Server Pengembangan

- **Mode Web (Browser)**:
  ```bash
  npx expo start --web
  ```

- **Mode Interaktif / Mobile (Expo Go di Android & iOS)**:
  ```bash
  npx expo start
  ```
  *Buka aplikasi **Expo Go** di ponsel Anda, lalu pindai QR code yang muncul di terminal.*

---

## 📤 Panduan Upload ke GitHub

Repositori ini sudah diinisialisasi dan siap untuk di-push ke repositori GitHub Anda:

```bash
# 1. Pastikan Anda berada di folder proyek
cd "D:\Semester\Semester 5\Pemvislab\ptm7"

# 2. Hubungkan ke repositori GitHub milik Anda
git remote add origin https://github.com/USERNAME/NAMA-REPO-ANDA.git

# 3. Ubah nama branch utama ke 'main' (opsional jika belum)
git branch -M main

# 4. Unggah (push) kode ke GitHub
git push -u origin main
```
