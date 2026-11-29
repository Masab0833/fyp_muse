import { router } from 'expo-router';
import HomeScreen from '../../src/components/HomeScreen';

// Thin route: the screen lives in HomeScreen so it can be tested
// without the router. The settings gear goes to the Settings tab;
// Plan a trip opens the trip setup flow, which is outside the tab
// group and has no tab bar.
export default function Home() {
  return (
    <HomeScreen
      onPlanTrip={() => router.push('/trip-setup')}
      onOpenSettings={() => router.push('/settings')}
      onOpenMyTrips={() => router.push('/my-trips')}
      onOpenAlerts={() => router.push('/alerts')}
      onOpenPlaces={() => router.push('/trip-setup')}
    />
  );
}
