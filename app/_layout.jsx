import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#6D28D9' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Ürün Kataloğu' }} />
      <Stack.Screen name="urun/[id]" options={{ title: 'Ürün Detayı' }} />
    </Stack>
  );
}