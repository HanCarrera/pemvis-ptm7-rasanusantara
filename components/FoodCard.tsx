import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { jarak, warna } from '@/constants/theme';
import { Makanan } from '@/types/food';
import { formatRupiah } from '@/utils/formatCurrency';

interface Props {
  item: Makanan;
  onPress: () => void;
  tampilkanDeskripsi?: boolean;
}

export default function FoodCard({
  item,
  onPress,
  tampilkanDeskripsi = false,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.kartu, pressed && { opacity: 0.85 }]}
    >
      <Image source={{ uri: item.gambar }} style={styles.gambar} />
      <View style={styles.konten}>
        <Text style={styles.kategori}>{item.kategori}</Text>
        <Text style={styles.nama} numberOfLines={2}>
          {item.nama}
        </Text>
        {tampilkanDeskripsi && (
          <Text style={styles.deskripsi} numberOfLines={2}>
            {item.deskripsi}
          </Text>
        )}
        <Text style={styles.harga}>{formatRupiah(item.harga)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kartu: {
    flexDirection: 'row',
    backgroundColor: warna.kartu,
    borderRadius: 12,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: warna.garis,
  },
  gambar: {
    width: 88,
    height: 88,
    borderRadius: 10,
    backgroundColor: '#e5e7eb',
  },
  konten: {
    flex: 1,
    justifyContent: 'center',
    gap: 3,
  },
  kategori: {
    fontSize: 11,
    fontWeight: '600',
    color: warna.primer,
    textTransform: 'uppercase',
  },
  nama: {
    fontSize: 15,
    fontWeight: 'bold',
    color: warna.teks,
  },
  deskripsi: {
    fontSize: 12,
    color: warna.teksRedup,
    lineHeight: 16,
  },
  harga: {
    fontSize: 15,
    fontWeight: 'bold',
    color: warna.teks,
    marginTop: jarak.xs,
  },
});
