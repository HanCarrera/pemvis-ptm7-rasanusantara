import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import FoodCard from '@/components/FoodCard';
import { jarak, warna } from '@/constants/theme';
import { DATA_MAKANAN } from '@/data/foods';

const DAFTAR_KATEGORI = ['Semua', 'Makanan Utama', 'Minuman', 'Snack'];

export default function BerandaScreen() {
  const router = useRouter();
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  const makananRekomendasi = DATA_MAKANAN.filter((item) => {
    const cocokRekomendasi = item.rekomendasi === true;
    const cocokKategori =
      kategoriAktif === 'Semua' || item.kategori === kategoriAktif;
    return cocokRekomendasi && cocokKategori;
  });

  return (
    <ScrollView
      style={styles.layar}
      contentContainerStyle={styles.konten}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.banner}>
        <Text style={styles.namaAplikasi}>RasaNusantara</Text>
        <Text style={styles.deskripsiSingkat}>
          Pesan hidangan favoritmu dengan cepat, hangat, dan praktis langsung
          dari genggaman.
        </Text>
        <Pressable
          style={styles.tombolBanner}
          onPress={() => router.push('/(tabs)/katalog')}
        >
          <Text style={styles.teksTombolBanner}>Lihat Semua Menu</Text>
        </Pressable>
      </View>

      <Text style={styles.judulBagian}>Kategori Menu</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.barisKategori}
      >
        {DAFTAR_KATEGORI.map((kategori) => {
          const aktif = kategori === kategoriAktif;
          return (
            <Pressable
              key={kategori}
              onPress={() => setKategoriAktif(kategori)}
              style={[styles.chip, aktif && styles.chipAktif]}
            >
              <Text style={[styles.teksChip, aktif && styles.teksChipAktif]}>
                {kategori}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.headerRekomendasi}>
        <Text style={styles.judulBagian}>Rekomendasi Pilihan</Text>
        <Text style={styles.subJumlah}>{makananRekomendasi.length} menu</Text>
      </View>

      <View style={styles.daftarRekomendasi}>
        {makananRekomendasi.map((item) => (
          <FoodCard
            key={item.id}
            item={item}
            onPress={() =>
              router.push({
                pathname: '/makanan/[id]',
                params: { id: item.id },
              })
            }
          />
        ))}
      </View>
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
    gap: 12,
  },
  banner: {
    backgroundColor: warna.primer,
    borderRadius: 16,
    padding: 20,
    gap: 8,
  },
  namaAplikasi: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  deskripsiSingkat: {
    fontSize: 14,
    color: '#ffedd5',
    lineHeight: 20,
  },
  tombolBanner: {
    alignSelf: 'flex-start',
    backgroundColor: '#ffffff',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    marginTop: 6,
  },
  teksTombolBanner: {
    color: warna.primer,
    fontWeight: 'bold',
    fontSize: 13,
  },
  judulBagian: {
    fontSize: 17,
    fontWeight: 'bold',
    color: warna.teks,
    marginTop: 4,
  },
  barisKategori: {
    gap: 8,
    paddingVertical: 4,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: warna.kartu,
    borderWidth: 1,
    borderColor: warna.garis,
  },
  chipAktif: {
    backgroundColor: warna.primer,
    borderColor: warna.primer,
  },
  teksChip: {
    color: warna.teks,
    fontWeight: '500',
  },
  teksChipAktif: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  headerRekomendasi: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subJumlah: {
    fontSize: 13,
    color: warna.teksRedup,
  },
  daftarRekomendasi: {
    gap: 10,
  },
});
