import { StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { warna } from '@/constants/theme';

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.teks}>Halaman tidak ditemukan.</Text>
      <Link href="/(tabs)" style={styles.link}>
        Kembali ke Beranda
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  teks: {
    fontSize: 16,
    color: warna.teks,
  },
  link: {
    color: warna.primer,
    fontWeight: 'bold',
  },
});
