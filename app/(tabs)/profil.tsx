import { useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { jarak, warna } from '@/constants/theme';

export default function ProfilScreen() {
  const [notifikasiPromo, setNotifikasiPromo] = useState(true);
  const [infoAktif, setInfoAktif] = useState<{
    judul: string;
    isi: string;
  } | null>(null);

  const tampilkanInfo = (judul: string, isi: string) => {
    setInfoAktif({ judul, isi });
    if (Platform.OS !== 'web') {
      Alert.alert(judul, isi);
    }
  };

  return (
    <ScrollView style={styles.layar} contentContainerStyle={styles.konten}>
      <View style={styles.kartuProfil}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={40} color="#ffffff" />
        </View>
        <Text style={styles.nama}>Andi Pratama</Text>
        <Text style={styles.email}>andi.pratama@mahasiswa.ac.id</Text>
        <Text style={styles.bio}>
          Mahasiswa Teknik Informatika • Pecinta kuliner nusantara dan kopi
          susu gula aren.
        </Text>
      </View>

      <View style={styles.kartuMenu}>
        <Text style={styles.judulBagian}>Pengaturan & Informasi</Text>

        <View style={styles.barisMenu}>
          <View style={styles.kiriMenu}>
            <Ionicons
              name="notifications-outline"
              size={20}
              color={warna.primer}
            />
            <Text style={styles.teksMenu}>Notifikasi Promo Makanan</Text>
          </View>
          <Switch
            value={notifikasiPromo}
            onValueChange={setNotifikasiPromo}
            trackColor={{ true: warna.primer }}
          />
        </View>

        <Pressable
          style={styles.barisMenu}
          onPress={() =>
            tampilkanInfo(
              'Alamat Tersimpan',
              'Jl. Brigjen Dharsono No. 12, Kedawung, Cirebon'
            )
          }
        >
          <View style={styles.kiriMenu}>
            <Ionicons name="location-outline" size={20} color={warna.primer} />
            <Text style={styles.teksMenu}>Alamat Pengiriman</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={warna.teksRedup} />
        </Pressable>

        <Pressable
          style={[styles.barisMenu, { borderBottomWidth: 0 }]}
          onPress={() =>
            tampilkanInfo(
              'Tentang Aplikasi',
              'RasaNusantara v1.0.0\nAplikasi Katalog & Pemesanan Makanan berbasis React Native dan Expo Router.'
            )
          }
        >
          <View style={styles.kiriMenu}>
            <Ionicons
              name="information-circle-outline"
              size={20}
              color={warna.primer}
            />
            <Text style={styles.teksMenu}>Informasi Aplikasi (v1.0.0)</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={warna.teksRedup} />
        </Pressable>
      </View>

      {infoAktif && (
        <View style={styles.kartuInfo}>
          <Text style={styles.judulInfo}>{infoAktif.judul}</Text>
          <Text style={styles.isiInfo}>{infoAktif.isi}</Text>
        </View>
      )}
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
    gap: 16,
  },
  kartuProfil: {
    backgroundColor: warna.kartu,
    borderRadius: 14,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: warna.garis,
    gap: 6,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: warna.primer,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  nama: {
    fontSize: 20,
    fontWeight: 'bold',
    color: warna.teks,
  },
  email: {
    fontSize: 14,
    color: warna.primer,
    fontWeight: '500',
  },
  bio: {
    fontSize: 13,
    color: warna.teksRedup,
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 4,
  },
  kartuMenu: {
    backgroundColor: warna.kartu,
    borderRadius: 14,
    padding: jarak.md,
    borderWidth: 1,
    borderColor: warna.garis,
  },
  judulBagian: {
    fontSize: 15,
    fontWeight: 'bold',
    color: warna.teks,
    marginBottom: 8,
  },
  barisMenu: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: warna.garis,
  },
  kiriMenu: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  teksMenu: {
    fontSize: 14,
    color: warna.teks,
  },
  kartuInfo: {
    backgroundColor: warna.primerMuda,
    borderRadius: 12,
    padding: jarak.md,
    borderWidth: 1,
    borderColor: '#fed7aa',
    gap: 4,
  },
  judulInfo: {
    fontSize: 14,
    fontWeight: 'bold',
    color: warna.primer,
  },
  isiInfo: {
    fontSize: 13,
    color: warna.teks,
    lineHeight: 19,
  },
});
