import { Pressable, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { theme } from '../src/theme';
import { DESTINATIONS } from '../src/data/destinations';
import { formatDateRange, tripDays } from '../src/utils/date';
import { formatPkr, perDayPkr } from '../src/utils/budget';
import {
  interestLabel,
  parseTripSetupAnswers,
  repairPriorityLabel,
} from '../src/utils/trip-setup';

// Plan placeholder: the wizard lands here after the loading
// screen, so the flow can be tried end to end. It shows a
// summary built from the answers the wizard collected, and
// says the real plan screen is next. It is a placeholder, not
// the plan screen: no itinerary, no map, no advisories. The
// answers arrive as one router param; a missing or corrupt
// param shows a designed empty state instead of a crash, so
// opening this route on its own is safe.
export default function Plan() {
  const params = useLocalSearchParams();
  const answers = parseTripSetupAnswers(params.answers);

  if (answers === null) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.heading}>No trip planned yet</Text>
        <Text style={styles.body}>
          Plan a trip first, and your trip will show here.
        </Text>
        <Pressable
          testID="plan-empty-plan-button"
          accessibilityRole="button"
          accessibilityLabel="Plan a trip"
          onPress={() => router.replace('/trip-setup')}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Plan a trip</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const placeNames = answers.places.map(
    (id) => DESTINATIONS.find((destination) => destination.id === id)?.name ?? id,
  );
  const interestNames = answers.interests.map(interestLabel);
  const perDay =
    answers.startDate !== null && answers.endDate !== null
      ? perDayPkr(answers.budgetPkr, answers.startDate, answers.endDate)
      : null;
  const days =
    answers.startDate !== null && answers.endDate !== null
      ? tripDays(answers.startDate, answers.endDate)
      : null;

  return (
    <SafeAreaView style={styles.container}>
      <Text testID="plan-heading" style={styles.heading}>
        Your trip
      </Text>
      <Text style={styles.note}>The real plan screen is next.</Text>

      {answers.city !== null ? (
        <Text testID="plan-summary-city" style={styles.row}>
          {`From ${answers.city}`}
        </Text>
      ) : null}
      {answers.startDate !== null && answers.endDate !== null ? (
        <Text testID="plan-summary-dates" style={styles.row}>
          {`${formatDateRange(answers.startDate, answers.endDate)} · ${days} days`}
        </Text>
      ) : null}
      {placeNames.length > 0 ? (
        <Text testID="plan-summary-places" style={styles.row}>
          {placeNames.join(', ')}
        </Text>
      ) : null}
      {interestNames.length > 0 ? (
        <Text testID="plan-summary-interests" style={styles.row}>
          {interestNames.join(', ')}
        </Text>
      ) : null}
      <Text testID="plan-summary-budget" style={styles.row}>
        {`PKR ${formatPkr(answers.budgetPkr)} total${perDay !== null ? ` · About PKR ${formatPkr(perDay)} per day` : ''}`}
      </Text>
      <Text testID="plan-summary-travelers" style={styles.row}>
        {answers.travelers === 1 ? '1 traveler' : `${answers.travelers} travelers`}
      </Text>
      {answers.priority !== null ? (
        <Text testID="plan-summary-priority" style={styles.row}>
          {repairPriorityLabel(answers.priority)}
        </Text>
      ) : null}

      <Pressable
        testID="plan-home-button"
        accessibilityRole="button"
        accessibilityLabel="Back to Home"
        onPress={() => router.replace('/home')}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Back to Home</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.space200,
    paddingBottom: theme.spacing.space200,
  },
  heading: {
    ...theme.typography.screenTitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.space150,
  },
  note: {
    ...theme.typography.secondary,
    color: theme.colors.textSubtle,
    marginBottom: theme.spacing.space400,
  },
  body: {
    ...theme.typography.body,
    color: theme.colors.text,
    marginBottom: theme.spacing.space400,
  },
  row: {
    ...theme.typography.body,
    color: theme.colors.text,
    marginBottom: theme.spacing.space150,
  },
  button: {
    minHeight: 56,
    marginTop: theme.spacing.space400,
    backgroundColor: theme.colors.backgroundBrandBold,
    borderRadius: theme.radius.medium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    ...theme.typography.buttonLabel,
    color: theme.colors.textInverse,
  },
});
