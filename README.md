# RasaNusantara

Aplikasi katalog dan pemesanan makanan berbasis React Native dan Expo Router (Tugas Pemrograman Visual PTM 7).

## Deskripsi

RasaNusantara mengimplementasikan pola Nested Navigation menggunakan Expo Router, menggabungkan Stack Navigator sebagai root navigator dan Bottom Tab Navigator untuk menu utama. Pengelolaan state keranjang belanja ditangani secara terpusat melalui React Context (`CartContext`) sehingga pembaruan item tersinkronisasi di seluruh halaman.

## Fitur Utama

- **Beranda (`app/(tabs)/index.tsx`)**: Ringkasan aplikasi, filter kategori (`Semua`, `Makanan Utama`, `Minuman`, `Snack`), dan daftar menu rekomendasi.
- **Katalog (`app/(tabs)/katalog.tsx`)**: Daftar 12 menu menggunakan `FlatList`, pencarian berdasarkan nama, dan filter kategori.
- **Detail Makanan (`app/makanan/[id].tsx`)**: Rute dinamis berdasarkan `id` yang menampilkan deskripsi menu, tombol tambah ke keranjang, dan navigasi langsung ke halaman checkout.
- **Keranjang (`app/(tabs)/keranjang.tsx`)**: Pengaturan jumlah pesanan, perhitungan subtotal per item, total pembayaran, dan hapus item.
- **Checkout (`app/checkout.tsx`)**: Ringkasan pesanan, alamat pengiriman, pembuatan nomor pesanan (`ORD-XXXXXX`), dan konfirmasi pesanan.
- **Profil (`app/(tabs)/profil.tsx`)**: Informasi profil pengguna, pengaturan notifikasi promo, dan detail informasi aplikasi.

## Struktur Proyek

```text
ptm7/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx        # Konfigurasi Bottom Tab Navigator
│   │   ├── index.tsx          # Halaman Beranda
│   │   ├── katalog.tsx        # Halaman Katalog
│   │   ├── keranjang.tsx      # Halaman Keranjang
│   │   └── profil.tsx         # Halaman Profil
│   ├── makanan/
│   │   └── [id].tsx           # Halaman Detail Makanan (rute dinamis)
│   ├── _layout.tsx            # Root Stack Navigator & CartProvider
│   ├── checkout.tsx           # Halaman Checkout & Konfirmasi Pesanan
│   └── +not-found.tsx         # Halaman Fallback 404
├── components/
│   └── FoodCard.tsx           # Komponen kartu menu makanan
├── constants/
│   └── theme.ts               # Konstanta warna dan spacing
├── context/
│   └── CartContext.tsx        # State management keranjang belanja
├── data/
│   └── foods.ts               # Data dummy 12 menu makanan
├── types/
│   └── food.ts                # Definisi tipe TypeScript
├── utils/
│   └── formatCurrency.ts      # Formatter mata uang Rupiah (IDR)
├── app.json
├── package.json
└── tsconfig.json
```

## Menjalankan Proyek

Instal dependensi lalu jalankan server pengembangan Expo:

```bash
npm install
npx expo start
```

Untuk membuka langsung melalui browser:

```bash
npx expo start --web
```
