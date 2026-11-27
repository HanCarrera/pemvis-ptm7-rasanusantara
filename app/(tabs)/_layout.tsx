import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import { warna } from '@/constants/theme';
import { useCart } from '@/context/CartContext';

export default function TabLayout() {
  const { totalItem } = useCart();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: warna.primer,
        tabBarInactiveTintColor: warna.teksRedup,
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Beranda',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="katalog"
        options={{
          title: 'Katalog',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="restaurant" size={size} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="keranjang"
        options={{
          title: 'Keranjang',
          tabBarBadge: totalItem > 0 ? totalItem : undefined,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cart" size={size} color={color as string} />
          ),
        }}
      />
      <Tabs.Screen
        name="profil"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color as string} />
          ),
        }}
      />
    </Tabs>
  );
}
