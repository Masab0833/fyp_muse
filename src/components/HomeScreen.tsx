import { useCallback, useEffect } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useAuth } from '../store/AuthContext';
import { theme } from '../theme';
import type { SavedTrip } from '../types/trip';
import { SAMPLE_TRIPS } from '../data/sample-trips';
import { todayLine } from '../utils/date';
import { firstNameOf } from '../utils/user';
import EmptyState from './EmptyState';
import NextTripCard from './NextTripCard';
import SectionHeading from './SectionHeading';
import TripCard from './TripCard';

// The Home screen: the first thing a user sees after logging in.
//
// Home is deliberately short. It holds the date, the greeting, the
// next trip and the other trips, and nothing else. My trips, Alerts
// and Settings are already in the bottom tab bar, so repeating them
// here as shortcut circles would be the same destination twice, and
// the account and settings icons in the header were a third copy of
// Settings. Planning a trip is the one action Home needs, and it is
// the quiet link beside the "Next trip" heading, which keeps it in
// sight without adding another block to the page.
//
// With no trips, the page would be a greeting over empty space, so
// the empty state replaces the trip sections and carries the plan
// action as a real button instead of the link.
//
// The trips come from the sample list until trip setup stores real
// ones; pass trips in to show a different list, and pass an empty
// list for the empty state.
type HomeScreenProps = {
  trips?: SavedTrip[];
  onPlanTrip: () => void;
};

export default function HomeScreen({
  trips = SAMPLE_TRIPS,
  onPlanTrip,
}: HomeScreenProps) {
  const { accounts, currentUser } = useAuth();
  const reduceMotion = useReducedMotion();
  const fade = useSharedValue(0);

  // The effect comes before the style worklet below: the lint rule
  // treats a shared value as immutable once a hook callback has
  // captured it, so the assignment must precede the capture. With
  // reduced motion the duration is 0, so the screen appears at once.
  useEffect(() => {
    fade.value = withTiming(1, {
      duration: reduceMotion ? 0 : theme.motion.duration.xlong,
    });
  }, [fade, reduceMotion]);

  const fadeStyle = useAnimatedStyle(() => ({ opacity: fade.value }));

  const renderTrip = useCallback(
    ({ item, index }: { item: SavedTrip; index: number }) => (
      <TripRow trip={item} index={index} reduceMotion={reduceMotion} />
    ),
    [reduceMotion],
  );

  if (!accounts.ok) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <Text style={styles.heading}>Hi there</Text>
          <Text style={styles.body}>
            The login list could not be loaded. Close the app and try
            again.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const greeting = `Hi ${firstNameOf(currentUser?.name ?? '')}`;
  const nextTrip = trips[0];
  const otherTrips = trips.slice(1);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Animated.View testID="home-fade" style={[styles.fade, fadeStyle]}>
        <FlatList
          testID="trips-list"
          data={otherTrips}
          keyExtractor={(trip) => trip.id}
          renderItem={renderTrip}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View>
              <View style={styles.header}>
                <Text testID="today-date" style={styles.date}>
                  {todayLine(new Date())}
                </Text>
                <Text testID="greeting" style={styles.heading}>
                  {greeting}
                </Text>
              </View>

              {nextTrip !== undefined ? (
                <View style={styles.nextTripBlock}>
                  <SectionHeading
                    title="Next trip"
                    action={{
                      label: 'Plan a new trip',
                      onPress: onPlanTrip,
                    }}
                  />
                  <NextTripCard trip={nextTrip} />
                </View>
              ) : null}

              {otherTrips.length > 0 ? (
                <SectionHeading title="Your trips" />
              ) : null}
            </View>
          }
          ListEmptyComponent={
            trips.length === 0 ? (
              <EmptyState
                testID="empty-trips"
                icon="map-outline"
                heading="No trips yet"
                body="Plan your first one and SafeSafar will check the roads before you go."
                actionLabel="Plan a trip"
                onPress={onPlanTrip}
                actionTestID="empty-plan-trip-button"
              />
            ) : undefined
          }
        />
      </Animated.View>
    </SafeAreaView>
  );
}

// One list row, with its own entrance so rows rise in order rather
// than all at once. Kept in this file because it is a list-row
// concern, not a reusable card: TripCard itself knows nothing about
// animation.
function TripRow({
  trip,
  index,
  reduceMotion,
}: {
  trip: SavedTrip;
  index: number;
  reduceMotion: boolean;
}) {
  const progress = useSharedValue(0);
  useEffect(() => {
    progress.value = withDelay(
      index * theme.motion.stagger,
      withTiming(1, {
        duration: reduceMotion ? 0 : theme.motion.duration.xlong,
      }),
    );
  }, [index, progress, reduceMotion]);

  const style = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * 14 }],
  }));

  return (
    <Animated.View style={style}>
      <TripCard trip={trip} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.canvas,
  },
  fade: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.home.screenMargin,
  },
  // Reference margins: 20, not 16. The extra four points is most of
  // what makes a layout look unhurried. With the shortcut row gone,
  // the header also gets a little air beneath it so the next trip
  // card starts as a separate thought rather than crowding the
  // greeting.
  listContent: {
    paddingHorizontal: theme.home.screenMargin,
    paddingTop: theme.spacing.space150,
    paddingBottom: theme.tabs.contentBottomPadding,
  },
  header: {
    marginBottom: theme.spacing.space400,
  },
  date: {
    ...theme.typography.caption,
    fontWeight: '500',
    color: theme.colors.textMuted,
    marginBottom: theme.spacing.space050,
  },
  heading: {
    ...theme.typography.display,
    color: theme.colors.text,
  },
  body: {
    ...theme.typography.body,
    color: theme.colors.text,
    textAlign: 'center',
    marginTop: theme.spacing.space100,
  },
  nextTripBlock: {
    marginBottom: theme.spacing.space300,
  },
});
