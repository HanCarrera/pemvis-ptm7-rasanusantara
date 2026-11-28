import { useState } from 'react';
import {
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { jarak, warna } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import { DATA_MAKANAN } from '@/data/foods';
import { formatRupiah } from '@/utils/formatCurrency';

export default function DetailMakananScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { tambahKeKeranjang } = useCart();
  const [ditambahkan, setDitambahkan] = useState(false);

  const makanan = DATA_MAKANAN.find((item) => item.id === id);

  if (!makanan) {
    return (
      <View style={styles.tengah}>
        <Text style={styles.teksError}>Data makanan tidak ditemukan.</Text>
        <Pressable style={styles.tombolSekunder} onPress={() => router.back()}>
          <Text style={styles.teksTombolSekunder}>Kembali</Text>
        </Pressable>
      </View>
    );
  }

  const tanganiTambahKeranjang = () => {
    tambahKeKeranjang(makanan);
    setDitambahkan(true);
    if (Platform.OS !== 'web') {
      Alert.alert(
        'Berhasil Ditambahkan',
        `${makanan.nama} telah dimasukkan ke dalam keranjang.`,
        [
          { text: 'Lanjut Belanja', style: 'cancel' },
          {
            text: 'Lihat Keranjang',
            onPress: () => router.push('/(tabs)/keranjang'),
          },
        ]
      );
    }
  };

  const tanganiCheckoutLangsung = () => {
    tambahKeKeranjang(makanan);
    router.push('/checkout');
  };

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.konten}>
      <Image source={{ uri: makanan.gambar }} style={styles.gambar} />

      <View style={styles.badgeKategori}>
        <Text style={styles.teksKategori}>{makanan.kategori}</Text>
      </View>

      <Text style={styles.nama}>{makanan.nama}</Text>
      <Text style={styles.harga}>{formatRupiah(makanan.harga)}</Text>

      <View style={styles.pemisah} />

      <Text style={styles.labelDeskripsi}>Deskripsi Menu</Text>
      <Text style={styles.deskripsi}>{makanan.deskripsi}</Text>

      {ditambahkan && (
        <View style={styles.notifikasiSukses}>
          <Text style={styles.teksNotifikasi}>
            {makanan.nama} berhasil ditambahkan ke keranjang.
          </Text>
          <Pressable onPress={() => router.push('/(tabs)/keranjang')}>
            <Text style={styles.tautanKeranjang}>Lihat Keranjang</Text>
          </Pressable>
        </View>
      )}

      <View style={styles.grupTombol}>
        <Pressable style={styles.tombolUtama} onPress={tanganiTambahKeranjang}>
          <Text style={styles.teksTombolUtama}>+ Tambah ke Keranjang</Text>
        </Pressable>

        <Pressable
          style={styles.tombolCheckout}
          onPress={tanganiCheckoutLangsung}
        >
          <Text style={styles.teksTombolUtama}>Pesan Langsung (Checkout)</Text>
        </Pressable>

        <Pressable style={styles.tombolSekunder} onPress={() => router.back()}>
          <Text style={styles.teksTombolSekunder}>Kembali</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: warna.kartu,
  },
  konten: {
    padding: jarak.md,
    gap: 10,
  },
  tengah: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    gap: 12,
  },
  teksError: {
    fontSize: 16,
    color: warna.teksRedup,
  },
  gambar: {
    width: '100%',
    height: 240,
    borderRadius: 14,
    backgroundColor: '#e5e7eb',
  },
  badgeKategori: {
    alignSelf: 'flex-start',
    backgroundColor: warna.primerMuda,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginTop: 4,
  },
  teksKategori: {
    color: warna.primer,
    fontWeight: 'bold',
    fontSize: 12,
  },
  nama: {
    fontSize: 22,
    fontWeight: 'bold',
    color: warna.teks,
  },
  harga: {
    fontSize: 20,
    fontWeight: 'bold',
    color: warna.primer,
  },
  pemisah: {
    height: 1,
    backgroundColor: warna.garis,
    marginVertical: 6,
  },
  labelDeskripsi: {
    fontSize: 15,
    fontWeight: 'bold',
    color: warna.teks,
  },
  deskripsi: {
    fontSize: 14,
    color: warna.teksRedup,
    lineHeight: 22,
  },
  grupTombol: {
    marginTop: 16,
    gap: 10,
  },
  notifikasiSukses: {
    backgroundColor: '#dcfce7',
    borderWidth: 1,
    borderColor: '#86efac',
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  teksNotifikasi: {
    flex: 1,
    color: '#166534',
    fontSize: 13,
    fontWeight: '500',
  },
  tautanKeranjang: {
    color: warna.sukses,
    fontWeight: 'bold',
    fontSize: 13,
  },
  tombolUtama: {
    backgroundColor: warna.primer,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  tombolCheckout: {
    backgroundColor: warna.sukses,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  teksTombolUtama: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  tombolSekunder: {
    borderWidth: 1,
    borderColor: warna.primer,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  teksTombolSekunder: {
    color: warna.primer,
    fontWeight: 'bold',
    fontSize: 15,
  },
});
