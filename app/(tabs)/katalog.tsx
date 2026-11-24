import { useMemo, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import FoodCard from '@/components/FoodCard';
import { jarak, warna } from '@/constants/theme';
import { DATA_MAKANAN } from '@/data/foods';

const KATEGORI = ['Semua', 'Makanan Utama', 'Minuman', 'Snack'];

export default function KatalogScreen() {
  const router = useRouter();
  const [kataKunci, setKataKunci] = useState('');
  const [kategoriDipilih, setKategoriDipilih] = useState('Semua');

  const hasilPencarian = useMemo(() => {
    return DATA_MAKANAN.filter((item) => {
      const cocokKategori =
        kategoriDipilih === 'Semua' || item.kategori === kategoriDipilih;
      const cocokNama = item.nama
        .toLowerCase()
        .includes(kataKunci.trim().toLowerCase());
      return cocokKategori && cocokNama;
    });
  }, [kataKunci, kategoriDipilih]);

  return (
    <View style={styles.layar}>
      <View style={styles.areaFilter}>
        <View style={styles.kotakCari}>
          <Ionicons name="search" size={18} color={warna.teksRedup} />
          <TextInput
            style={styles.inputCari}
            placeholder="Cari nama makanan atau minuman..."
            value={kataKunci}
            onChangeText={setKataKunci}
          />
          {kataKunci.length > 0 && (
            <Pressable onPress={() => setKataKunci('')}>
              <Ionicons name="close-circle" size={18} color={warna.teksRedup} />
            </Pressable>
          )}
        </View>

        <View style={styles.barisKategori}>
          {KATEGORI.map((kat) => {
            const aktif = kat === kategoriDipilih;
            return (
              <Pressable
                key={kat}
                onPress={() => setKategoriDipilih(kat)}
                style={[styles.chip, aktif && styles.chipAktif]}
              >
                <Text style={[styles.teksChip, aktif && styles.teksChipAktif]}>
                  {kat}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.infoJumlah}>
          Menampilkan {hasilPencarian.length} menu makanan
        </Text>
      </View>

      <FlatList
        data={hasilPencarian}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.daftarKonten}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <FoodCard
            item={item}
            tampilkanDeskripsi
            onPress={() =>
              router.push({
                pathname: '/makanan/[id]',
                params: { id: item.id },
              })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={styles.teksKosong}>
            Makanan dengan kata kunci "{kataKunci}" tidak ditemukan.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: warna.latar,
  },
  areaFilter: {
    padding: jarak.md,
    paddingBottom: 8,
    backgroundColor: warna.kartu,
    borderBottomWidth: 1,
    borderBottomColor: warna.garis,
    gap: 10,
  },
  kotakCari: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: warna.latar,
    borderWidth: 1,
    borderColor: warna.garis,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 44,
    gap: 8,
  },
  inputCari: {
    flex: 1,
    fontSize: 15,
    color: warna.teks,
  },
  barisKategori: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: warna.latar,
    borderWidth: 1,
    borderColor: warna.garis,
  },
  chipAktif: {
    backgroundColor: warna.primer,
    borderColor: warna.primer,
  },
  teksChip: {
    fontSize: 12,
    color: warna.teks,
  },
  teksChipAktif: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  infoJumlah: {
    fontSize: 12,
    color: warna.teksRedup,
  },
  daftarKonten: {
    padding: jarak.md,
  },
  teksKosong: {
    textAlign: 'center',
    color: warna.teksRedup,
    marginTop: 40,
  },
});
