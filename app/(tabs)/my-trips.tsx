import { router } from 'expo-router';
import PlaceholderScreen from '../../src/components/PlaceholderScreen';

// My trips is not built yet. Until it is, the tab says what it will
// hold and sends the user to the one flow that works: planning a
// trip. Saved trips are not stored yet either, so promising a list
// here would be untrue.
export default function MyTrips() {
  return (
    <PlaceholderScreen
      heading="My trips"
      icon="map-outline"
      body="Every trip you plan will live here, with its dates and its safety status."
      actionLabel="Plan a trip"
      onAction={() => router.push('/trip-setup')}
    />
  );
}
