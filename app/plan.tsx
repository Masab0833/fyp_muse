import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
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
import EmptyState from '../src/components/EmptyState';
import PlanSummaryRow from '../src/components/PlanSummaryRow';
import PrimaryButton from '../src/components/PrimaryButton';

// The plan summary: where the wizard lands after its loading
// screen. It is a summary, not the itinerary screen: no day-by-day
// plan, no map, no advisories. The answers arrive as one router
// param; a missing or corrupt param shows a designed empty state
// instead of a crash, so opening this route on its own is safe.
//
// Layout: the destination photo carries the trip's headline, a
// cream cost strip under it states the total and the per-day
// figure, then one details card holds the rest as labelled rows.
// The cost is the largest number on the screen because it is the
// answer users check first after a wizard.
export default function Plan() {
  const params = useLocalSearchParams();
  const answers = parseTripSetupAnswers(params.answers);

  if (answers === null) {
    return (
      <SafeAreaView style={styles.container}>
        <EmptyState
          icon="map-outline"
          heading="No trip planned yet"
          body="Plan a trip first, and your trip will show here."
          actionLabel="Plan a trip"
          onPress={() => router.replace('/trip-setup')}
          actionTestID="plan-empty-plan-button"
        />
      </SafeAreaView>
    );
  }

  const destinations = answers.places
    .map((id) => DESTINATIONS.find((destination) => destination.id === id))
    .filter((destination) => destination !== undefined);
  const placeNames = destinations.map((destination) => destination.name);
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
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.hero}>
          <Image
            source={require('../assets/images/login-background.jpg')}
            resizeMode="cover"
            style={styles.heroPhoto}
            importantForAccessibility="no"
            accessibilityElementsHidden
          />
          <View style={styles.heroScrim} />
          <View style={styles.heroText}>
            <Text style={styles.heroKicker}>Your trip</Text>
            <Text testID="plan-heading" style={styles.heroTitle}>
              {placeNames.length > 0 ? placeNames.join(' and ') : 'Your trip'}
            </Text>
            {answers.city !== null ? (
              <Text testID="plan-summary-city" style={styles.heroMeta}>
                {`From ${answers.city}`}
              </Text>
            ) : null}
          </View>
        </View>

        <View style={styles.costStrip}>
          <View style={styles.costBlock}>
            <Text style={styles.costLabel}>Total budget</Text>
            <Text testID="plan-summary-budget" style={styles.costValue}>
              {`PKR ${formatPkr(answers.budgetPkr)}`}
            </Text>
            {perDay !== null ? (
              <Text style={styles.costSub}>
                {`About PKR ${formatPkr(perDay)} per day`}
              </Text>
            ) : null}
          </View>
          {days !== null ? (
            <View style={styles.daysBlock}>
              <Text style={styles.daysValue}>{days}</Text>
              <Text style={styles.costLabel}>
                {days === 1 ? 'day' : 'days'}
              </Text>
            </View>
          ) : null}
        </View>

        <View style={styles.card}>
          {answers.startDate !== null && answers.endDate !== null ? (
            <PlanSummaryRow
              icon="calendar-outline"
              label="Dates"
              value={formatDateRange(answers.startDate, answers.endDate)}
              valueTestID="plan-summary-dates"
            />
          ) : null}
          {placeNames.length > 0 ? (
            <PlanSummaryRow
              icon="location-outline"
              label="Places"
              value={placeNames.join(', ')}
              valueTestID="plan-summary-places"
            />
          ) : null}
          {interestNames.length > 0 ? (
            <PlanSummaryRow
              icon="heart-outline"
              label="Interests"
              value={interestNames.join(', ')}
              valueTestID="plan-summary-interests"
            />
          ) : null}
          <PlanSummaryRow
            icon="people-outline"
            label="Group"
            value={
              answers.travelers === 1
                ? '1 traveler'
                : `${answers.travelers} travelers`
            }
            valueTestID="plan-summary-travelers"
          />
          {answers.priority !== null ? (
            <PlanSummaryRow
              icon="shield-checkmark-outline"
              label="If roads close"
              value={repairPriorityLabel(answers.priority)}
              valueTestID="plan-summary-priority"
              isLast
            />
          ) : null}
        </View>

        <Text style={styles.note}>
          Your day-by-day plan comes next. We will check the roads before
          each day.
        </Text>

        <PrimaryButton
          testID="plan-home-button"
          label="Back to Home"
          accessibilityLabel="Back to Home"
          onPress={() => router.replace('/home')}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.canvas,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: theme.home.screenMargin,
    paddingTop: theme.spacing.space100,
    paddingBottom: theme.spacing.space400,
  },
  hero: {
    height: 220,
    borderRadius: theme.radius.surface,
    overflow: 'hidden',
    backgroundColor: theme.colors.surfaceSunken,
    justifyContent: 'flex-end',
  },
  heroPhoto: {
    ...StyleSheet.absoluteFill,
  },
  // The only place a wash is used: white text on a photo needs a
  // predictable value underneath it. The wash is on the photo, never
  // on a UI surface.
  heroScrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: theme.colors.blanket,
    opacity: 0.42,
  },
  heroText: {
    padding: theme.spacing.space300,
  },
  heroKicker: {
    ...theme.typography.caption,
    fontWeight: '600',
    color: theme.colors.textInverse,
    marginBottom: theme.spacing.space050,
  },
  heroTitle: {
    ...theme.typography.sectionTitle,
    color: theme.colors.textInverse,
  },
  heroMeta: {
    ...theme.typography.secondary,
    color: theme.colors.textInverse,
    marginTop: theme.spacing.space050,
  },
  // The cost strip: cream, inset in the paper page, sitting between
  // the photo and the details card as the answer to "what will this
  // cost me".
  costStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.space200,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.surface,
    padding: theme.spacing.space300,
    marginTop: theme.spacing.space200,
    shadowColor: theme.elevation.card.color,
    shadowOpacity: theme.elevation.card.opacity,
    shadowRadius: theme.elevation.card.radius,
    shadowOffset: { width: 0, height: theme.elevation.card.offsetY },
    elevation: theme.elevation.card.elevation,
  },
  costBlock: {
    flex: 1,
  },
  costLabel: {
    ...theme.typography.caption,
    fontWeight: '600',
    color: theme.colors.textSubtle,
    marginBottom: theme.spacing.space050,
  },
  costValue: {
    ...theme.typography.metricLarge,
    color: theme.colors.text,
  },
  costSub: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSubtle,
    marginTop: theme.spacing.space050,
  },
  daysBlock: {
    alignItems: 'center',
    paddingLeft: theme.spacing.space200,
    borderLeftWidth: 1,
    borderLeftColor: theme.colors.hairline,
    minWidth: 88,
  },
  daysValue: {
    ...theme.typography.metricLarge,
    color: theme.colors.text,
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.surface,
    paddingHorizontal: theme.home.screenMargin,
    paddingVertical: theme.spacing.space050,
    marginTop: theme.spacing.space200,
    shadowColor: theme.elevation.card.color,
    shadowOpacity: theme.elevation.card.opacity,
    shadowRadius: theme.elevation.card.radius,
    shadowOffset: { width: 0, height: theme.elevation.card.offsetY },
    elevation: theme.elevation.card.elevation,
  },
  note: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSubtle,
    marginTop: theme.spacing.space300,
    marginBottom: theme.spacing.space200,
  },
});
