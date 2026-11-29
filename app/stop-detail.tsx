// Thin route: the stop detail screen lives in
// StopDetailScreen so it can be tested without the router. The
// stop is picked by index and the answers travel as one JSON
// param, the same pattern as the plan route (see
// src/utils/trip-setup.ts for why). A missing or corrupt param
// shows a designed empty state instead of a crash, and an index
// that is not on the trip shows the screen's own "Stop not
// found" state.
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { theme } from '../src/theme';
import { parseTripSetupAnswers } from '../src/utils/trip-setup';
import EmptyState from '../src/components/EmptyState';
import StopDetailScreen from '../src/components/StopDetailScreen';

export default function StopDetail() {
  const params = useLocalSearchParams();
  const answers = parseTripSetupAnswers(params.answers);
  const stopIndex =
    typeof params.stop === 'string' ? Number(params.stop) : Number.NaN;

  if (answers === null) {
    return (
      <SafeAreaView style={styles.container}>
        <EmptyState
          icon="map-outline"
          heading="No trip planned yet"
          body="Plan a trip first, and your trip will show here."
          actionLabel="Plan a trip"
          onPress={() => router.replace('/trip-setup')}
          actionTestID="stop-detail-empty-plan-button"
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <StopDetailScreen
        answers={answers}
        stopIndex={Number.isInteger(stopIndex) ? stopIndex : -1}
        onBack={() => router.back()}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.canvas,
  },
});
