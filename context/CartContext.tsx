import React, { createContext, useContext, useMemo, useState } from 'react';
import { ItemKeranjang, Makanan } from '@/types/food';

interface CartContextType {
  keranjang: ItemKeranjang[];
  tambahKeKeranjang: (makanan: Makanan) => void;
  ubahJumlah: (id: string, perubahan: number) => void;
  hapusDariKeranjang: (id: string) => void;
  kosongkanKeranjang: () => void;
  totalHarga: number;
  totalItem: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [keranjang, setKeranjang] = useState<ItemKeranjang[]>([]);

  const tambahKeKeranjang = (makanan: Makanan) => {
    setKeranjang((prev) => {
      const indeks = prev.findIndex((item) => item.makanan.id === makanan.id);
      if (indeks > -1) {
        const salinan = [...prev];
        salinan[indeks] = {
          ...salinan[indeks],
          jumlah: salinan[indeks].jumlah + 1,
        };
        return salinan;
      }
      return [...prev, { makanan, jumlah: 1 }];
    });
  };

  const ubahJumlah = (id: string, perubahan: number) => {
    setKeranjang((prev) =>
      prev
        .map((item) =>
          item.makanan.id === id
            ? { ...item, jumlah: item.jumlah + perubahan }
            : item
        )
        .filter((item) => item.jumlah > 0)
    );
  };

  const hapusDariKeranjang = (id: string) => {
    setKeranjang((prev) => prev.filter((item) => item.makanan.id !== id));
  };

  const kosongkanKeranjang = () => {
    setKeranjang([]);
  };

  const totalHarga = useMemo(
    () =>
      keranjang.reduce(
        (total, item) => total + item.makanan.harga * item.jumlah,
        0
      ),
    [keranjang]
  );

  const totalItem = useMemo(
    () => keranjang.reduce((total, item) => total + item.jumlah, 0),
    [keranjang]
  );

  return (
    <CartContext.Provider
      value={{
        keranjang,
        tambahKeKeranjang,
        ubahJumlah,
        hapusDariKeranjang,
        kosongkanKeranjang,
        totalHarga,
        totalItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart harus digunakan di dalam CartProvider');
  }
  return context;
}
