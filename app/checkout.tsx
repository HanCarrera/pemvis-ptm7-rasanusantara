import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { jarak, warna } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import { formatRupiah } from '@/utils/formatCurrency';

export default function CheckoutScreen() {
  const router = useRouter();
  const { keranjang, totalHarga, kosongkanKeranjang } = useCart();
  const [pesananBerhasil, setPesananBerhasil] = useState(false);
  const [nomorPesanan, setNomorPesanan] = useState('');
  const [totalDibayar, setTotalDibayar] = useState(0);

  const prosesCheckout = () => {
    const kodeAcak = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    setNomorPesanan(kodeAcak);
    setTotalDibayar(totalHarga);
    setPesananBerhasil(true);
    kosongkanKeranjang();
  };

  if (pesananBerhasil) {
    return (
      <View style={styles.konfirmasiContainer}>
        <Ionicons name="checkmark-circle" size={80} color={warna.sukses} />
        <Text style={styles.judulSukses}>Pesanan Berhasil Dibuat!</Text>
        <Text style={styles.subSukses}>
          Terima kasih telah memesan di RasaNusantara. Pesananmu sedang segera
          disiapkan oleh dapur kami.
        </Text>

        <View style={styles.kartuNota}>
          <View style={styles.barisNota}>
            <Text style={styles.labelNota}>Nomor Pesanan</Text>
            <Text style={styles.nilaiNota}>{nomorPesanan}</Text>
          </View>
          <View style={styles.barisNota}>
            <Text style={styles.labelNota}>Total Pembayaran</Text>
            <Text style={styles.nilaiNota}>{formatRupiah(totalDibayar)}</Text>
          </View>
          <View style={styles.barisNota}>
            <Text style={styles.labelNota}>Status</Text>
            <Text style={[styles.nilaiNota, { color: warna.sukses }]}>
              Sedang Diproses
            </Text>
          </View>
        </View>

        <Pressable
          style={styles.tombolUtama}
          onPress={() => router.replace('/(tabs)')}
        >
          <Text style={styles.teksTombolUtama}>Kembali ke Beranda</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.konten}>
      <View style={styles.kartu}>
        <Text style={styles.judulBagian}>Alamat Pengantaran</Text>
        <Text style={styles.namaPenerima}>Andi Pratama (0812-3456-7890)</Text>
        <Text style={styles.alamat}>
          Jl. Brigjen Dharsono No. 12, Kedawung, Cirebon
        </Text>
      </View>

      <View style={styles.kartu}>
        <Text style={styles.judulBagian}>Ringkasan Pesanan</Text>
        {keranjang.map((item) => (
          <View key={item.makanan.id} style={styles.barisItem}>
            <Text style={styles.namaItem}>
              {item.jumlah}x {item.makanan.nama}
            </Text>
            <Text style={styles.hargaItem}>
              {formatRupiah(item.makanan.harga * item.jumlah)}
            </Text>
          </View>
        ))}

        <View style={styles.pemisah} />

        <View style={styles.barisTotal}>
          <Text style={styles.labelTotal}>Total Harga Pesanan</Text>
          <Text style={styles.nilaiTotal}>{formatRupiah(totalHarga)}</Text>
        </View>
      </View>

      <Pressable
        style={[
          styles.tombolUtama,
          keranjang.length === 0 && { opacity: 0.5 },
        ]}
        disabled={keranjang.length === 0}
        onPress={prosesCheckout}
      >
        <Text style={styles.teksTombolUtama}>Checkout Sekarang</Text>
      </Pressable>

      <Pressable style={styles.tombolBatal} onPress={() => router.back()}>
        <Text style={styles.teksTombolBatal}>Kembali ke Keranjang</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: warna.latar,
  },
  konten: {
    padding: jarak.md,
    gap: 14,
  },
  kartu: {
    backgroundColor: warna.kartu,
    borderRadius: 12,
    padding: jarak.md,
    borderWidth: 1,
    borderColor: warna.garis,
    gap: 8,
  },
  judulBagian: {
    fontSize: 16,
    fontWeight: 'bold',
    color: warna.teks,
    marginBottom: 4,
  },
  namaPenerima: {
    fontSize: 14,
    fontWeight: '600',
    color: warna.teks,
  },
  alamat: {
    fontSize: 13,
    color: warna.teksRedup,
    lineHeight: 18,
  },
  barisItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  namaItem: {
    flex: 1,
    fontSize: 14,
    color: warna.teks,
  },
  hargaItem: {
    fontSize: 14,
    fontWeight: '600',
    color: warna.teks,
  },
  pemisah: {
    height: 1,
    backgroundColor: warna.garis,
    marginVertical: 6,
  },
  barisTotal: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelTotal: {
    fontSize: 15,
    fontWeight: 'bold',
    color: warna.teks,
  },
  nilaiTotal: {
    fontSize: 19,
    fontWeight: 'bold',
    color: warna.primer,
  },
  tombolUtama: {
    backgroundColor: warna.primer,
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
    alignItems: 'center',
  },
  teksTombolUtama: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  tombolBatal: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  teksTombolBatal: {
    color: warna.teksRedup,
    fontWeight: '600',
  },
  konfirmasiContainer: {
    flex: 1,
    backgroundColor: warna.kartu,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    gap: 12,
  },
  judulSukses: {
    fontSize: 22,
    fontWeight: 'bold',
    color: warna.teks,
  },
  subSukses: {
    fontSize: 14,
    color: warna.teksRedup,
    textAlign: 'center',
    lineHeight: 20,
  },
  kartuNota: {
    width: '100%',
    backgroundColor: warna.latar,
    borderRadius: 12,
    padding: 16,
    gap: 10,
    marginVertical: 12,
    borderWidth: 1,
    borderColor: warna.garis,
  },
  barisNota: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  labelNota: {
    color: warna.teksRedup,
    fontSize: 14,
  },
  nilaiNota: {
    fontWeight: 'bold',
    color: warna.teks,
    fontSize: 14,
  },
});
