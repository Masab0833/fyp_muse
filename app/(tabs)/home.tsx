import { router } from 'expo-router';
import HomeScreen from '../../src/components/HomeScreen';

// Thin route: the screen lives in HomeScreen so it can be tested
// without the router. Home has one action, planning a trip, which
// opens the setup flow outside the tab group. Settings, My trips and
// Alerts are not wired here: the bottom tab bar already owns them.
export default function Home() {
  return (
    <HomeScreen onPlanTrip={() => router.push('/trip-setup')} />
  );
}
