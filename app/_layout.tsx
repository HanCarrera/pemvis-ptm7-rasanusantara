import { Stack } from 'expo-router';
import { warna } from '@/constants/theme';
import { CartProvider } from '@/context/CartContext';

export default function RootLayout() {
  return (
    <CartProvider>
      <Stack
        screenOptions={{
          headerTintColor: warna.primer,
          headerTitleStyle: { fontWeight: 'bold', color: warna.teks },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="makanan/[id]"
          options={{ title: 'Detail Makanan' }}
        />
        <Stack.Screen
          name="checkout"
          options={{ title: 'Checkout Pesanan' }}
        />
      </Stack>
    </CartProvider>
  );
}
