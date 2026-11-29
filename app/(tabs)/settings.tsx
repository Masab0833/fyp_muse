import { router } from 'expo-router';
import PlaceholderScreen from '../../src/components/PlaceholderScreen';

// Settings is not built yet. Sign out does not exist yet either, so
// this tab does not offer it. It points back to Home, which is real.
export default function Settings() {
  return (
    <PlaceholderScreen
      heading="Settings"
      icon="settings-outline"
      body="Your account, travel preferences and alert settings will be here."
      actionLabel="Back to Home"
      onAction={() => router.push('/home')}
    />
  );
}
