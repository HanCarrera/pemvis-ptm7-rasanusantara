import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { jarak, warna } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import { formatRupiah } from '@/utils/formatCurrency';

export default function KeranjangScreen() {
  const router = useRouter();
  const { keranjang, ubahJumlah, hapusDariKeranjang, totalHarga } = useCart();

  if (keranjang.length === 0) {
    return (
      <View style={styles.kosongContainer}>
        <Ionicons name="cart-outline" size={64} color={warna.teksRedup} />
        <Text style={styles.judulKosong}>Keranjang Masih Kosong</Text>
        <Text style={styles.subKosong}>
          Yuk pilih menu makanan favoritmu dari halaman katalog terlebih dahulu.
        </Text>
        <Pressable
          style={styles.tombolKatalog}
          onPress={() => router.push('/(tabs)/katalog')}
        >
          <Text style={styles.teksTombol}>Jelajahi Katalog</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.layar}>
      <FlatList
        data={keranjang}
        keyExtractor={(item) => item.makanan.id}
        contentContainerStyle={styles.daftar}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => {
          const subtotal = item.makanan.harga * item.jumlah;
          return (
            <View style={styles.kartuItem}>
              <Image
                source={{ uri: item.makanan.gambar }}
                style={styles.gambar}
              />
              <View style={styles.infoItem}>
                <Text style={styles.nama}>{item.makanan.nama}</Text>
                <Text style={styles.hargaSatuan}>
                  {formatRupiah(item.makanan.harga)} / porsi
                </Text>
                <Text style={styles.subtotal}>
                  Subtotal: {formatRupiah(subtotal)}
                </Text>

                <View style={styles.barisAksi}>
                  <View style={styles.kontrolJumlah}>
                    <Pressable
                      style={styles.tombolQty}
                      onPress={() => ubahJumlah(item.makanan.id, -1)}
                    >
                      <Text style={styles.teksQty}>-</Text>
                    </Pressable>
                    <Text style={styles.angkaQty}>{item.jumlah}</Text>
                    <Pressable
                      style={styles.tombolQty}
                      onPress={() => ubahJumlah(item.makanan.id, 1)}
                    >
                      <Text style={styles.teksQty}>+</Text>
                    </Pressable>
                  </View>

                  <Pressable
                    onPress={() => hapusDariKeranjang(item.makanan.id)}
                    style={styles.tombolHapus}
                  >
                    <Ionicons
                      name="trash-outline"
                      size={18}
                      color={warna.bahaya}
                    />
                    <Text style={styles.teksHapus}>Hapus</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          );
        }}
      />

      <View style={styles.footerTotal}>
        <View style={styles.barisTotal}>
          <Text style={styles.labelTotal}>Total Pembayaran</Text>
          <Text style={styles.nilaiTotal}>{formatRupiah(totalHarga)}</Text>
        </View>
        <Pressable
          style={styles.tombolCheckout}
          onPress={() => router.push('/checkout')}
        >
          <Text style={styles.teksTombol}>Lanjut ke Checkout</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: warna.latar,
  },
  kosongContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 10,
    backgroundColor: warna.latar,
  },
  judulKosong: {
    fontSize: 18,
    fontWeight: 'bold',
    color: warna.teks,
  },
  subKosong: {
    fontSize: 14,
    color: warna.teksRedup,
    textAlign: 'center',
    lineHeight: 20,
  },
  tombolKatalog: {
    backgroundColor: warna.primer,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 8,
  },
  daftar: {
    padding: jarak.md,
  },
  kartuItem: {
    flexDirection: 'row',
    backgroundColor: warna.kartu,
    borderRadius: 12,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: warna.garis,
  },
  gambar: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#e5e7eb',
  },
  infoItem: {
    flex: 1,
    gap: 4,
  },
  nama: {
    fontSize: 15,
    fontWeight: 'bold',
    color: warna.teks,
  },
  hargaSatuan: {
    fontSize: 12,
    color: warna.teksRedup,
  },
  subtotal: {
    fontSize: 14,
    fontWeight: 'bold',
    color: warna.primer,
  },
  barisAksi: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  kontrolJumlah: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tombolQty: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: warna.latar,
    borderWidth: 1,
    borderColor: warna.garis,
    justifyContent: 'center',
    alignItems: 'center',
  },
  teksQty: {
    fontSize: 16,
    fontWeight: 'bold',
    color: warna.teks,
  },
  angkaQty: {
    fontSize: 15,
    fontWeight: 'bold',
    color: warna.teks,
  },
  tombolHapus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  teksHapus: {
    color: warna.bahaya,
    fontSize: 13,
    fontWeight: '600',
  },
  footerTotal: {
    backgroundColor: warna.kartu,
    padding: jarak.md,
    borderTopWidth: 1,
    borderTopColor: warna.garis,
    gap: 12,
  },
  barisTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelTotal: {
    fontSize: 15,
    color: warna.teksRedup,
  },
  nilaiTotal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: warna.teks,
  },
  tombolCheckout: {
    backgroundColor: warna.primer,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  teksTombol: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
