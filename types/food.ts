export type KategoriMakanan = 'Makanan Utama' | 'Minuman' | 'Snack';

export interface Makanan {
  id: string;
  nama: string;
  kategori: KategoriMakanan;
  harga: number;
  deskripsi: string;
  gambar: string;
  rekomendasi?: boolean;
}

export interface ItemKeranjang {
  makanan: Makanan;
  jumlah: number;
}
