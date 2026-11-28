import { Stack } from 'expo-router';

// The route map is the app/ folder. Header is off everywhere: screens
// draw their own top bar per DESIGN.md, never the platform default.
export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
