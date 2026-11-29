import { router } from 'expo-router';
import PlaceholderScreen from '../../src/components/PlaceholderScreen';

// Alerts is not built yet. The tab explains what it will show and
// points at the honest alternative today: the safety status on a
// planned trip. Mock advisories exist in the dataset only, so no
// alert is shown here that a user could mistake for real.
export default function Alerts() {
  return (
    <PlaceholderScreen
      heading="Alerts"
      icon="notifications-outline"
      body="Road and weather warnings for the places in your trips will appear here."
      actionLabel="Plan a trip"
      onAction={() => router.push('/trip-setup')}
    />
  );
}
