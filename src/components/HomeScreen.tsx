import { useCallback, useEffect } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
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
import { firstNameOf, initialsOf } from '../utils/user';
import EmptyState from './EmptyState';
import NextTripCard from './NextTripCard';
import PrimaryButton from './PrimaryButton';
import SectionHeading from './SectionHeading';
import TripCard from './TripCard';

// The Home screen: the first thing a user sees after logging in.
// A small date line, a display greeting, then the one action the
// screen exists for: Plan a trip, full width and blue, at the top
// where it cannot be missed. Below it the next trip as a dark
// conditions card, then the other trips as cards. The greeting is
// the only display-size text, so the eye lands on it first and the
// plan button second, which is the order the user asked for.
//
// The plan button is a real button, not the trip card in disguise:
// the card used to double as the plan control, which left "Plan a
// trip" with no visible control of its own once a trip existed.
// Each trip card rises in with a short stagger; with reduced motion
// on, every card is simply there.
//
// The trips come from the sample list until trip setup stores real
// ones; pass trips in to show a different list, and pass an empty
// list for the empty state.
type HomeScreenProps = {
  trips?: SavedTrip[];
  onPlanTrip: () => void;
  onOpenSettings: () => void;
};

export default function HomeScreen({
  trips = SAMPLE_TRIPS,
  onPlanTrip,
  onOpenSettings,
}: HomeScreenProps) {
  const { accounts, currentUser } = useAuth();
  const reduceMotion = useReducedMotion();
  const fade = useSharedValue(0);

  // The effect comes before the style worklet below: the lint
  // rule treats a shared value as immutable once a hook callback
  // has captured it, so the assignment must precede the capture.
  // With reduced motion the duration is 0, so the screen appears at
  // once instead of fading.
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
  const initials = initialsOf(currentUser?.name ?? '');
  // The hero features the next trip and the list carries the rest,
  // so no trip is shown twice on the same screen. With no trips at
  // all, the hero is the call to plan one and the empty state does
  // the explaining.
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
                <View style={styles.greetingBlock}>
                  <Text testID="today-date" style={styles.date}>
                    {todayLine(new Date())}
                  </Text>
                  <Text testID="greeting" style={styles.heading}>
                    {greeting}
                  </Text>
                </View>
                <View style={styles.headerActions}>
                  <View
                    testID="avatar"
                    style={styles.avatar}
                    accessibilityElementsHidden
                  >
                    {initials === '' ? (
                      <Ionicons
                        name="person-outline"
                        size={22}
                        color={theme.colors.onInk}
                      />
                    ) : (
                      <Text style={styles.avatarText}>{initials}</Text>
                    )}
                  </View>
                  <Pressable
                    testID="settings-button"
                    accessibilityRole="button"
                    accessibilityLabel="Settings"
                    onPress={onOpenSettings}
                    style={({ pressed }) => [
                      styles.settingsButton,
                      pressed ? styles.settingsButtonPressed : null,
                    ]}
                  >
                    <Ionicons
                      name="settings-outline"
                      size={22}
                      color={theme.colors.text}
                    />
                  </Pressable>
                </View>
              </View>

              <View style={styles.planButtonWrap}>
                <PrimaryButton
                  testID="plan-trip-button"
                  label="Plan a new trip"
                  accessibilityLabel="Plan a new trip"
                  onPress={onPlanTrip}
                />
              </View>

              <NextTripCard trip={nextTrip} />

              {otherTrips.length > 0 ? (
                <SectionHeading title="More trips" />
              ) : null}
            </View>
          }
          ListEmptyComponent={
            trips.length === 0 ? (
              <EmptyState
                testID="empty-trips"
                icon="map-outline"
                heading="No trips yet"
                body="No saved trips yet. Tap Plan a new trip above, and your trip will appear on this screen."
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
// concern, not a reusable card: TripCard itself knows nothing
// about animation.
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
    transform: [{ translateY: (1 - progress.value) * 16 }],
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
    backgroundColor: theme.colors.paper,
  },
  fade: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.space200,
  },
  listContent: {
    paddingHorizontal: theme.spacing.space200,
    paddingTop: theme.spacing.space150,
    paddingBottom: theme.tabs.contentBottomPadding,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.space300,
    gap: theme.spacing.space150,
  },
  greetingBlock: {
    flex: 1,
    flexShrink: 1,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.space100,
    flexShrink: 0,
  },
  date: {
    ...theme.typography.caption,
    fontWeight: '600',
    color: theme.colors.textSubtle,
    marginBottom: theme.spacing.space050,
  },
  // The one primary action on Home, full width, directly under the
  // greeting. It sits above the next-trip card so it is always in
  // the first screenful, whether or not the user has trips.
  planButtonWrap: {
    marginBottom: theme.spacing.space200,
  },
  heading: {
    ...theme.typography.display,
    color: theme.colors.text,
  },
  // Ink disc: the avatar is decoration, since the greeting already
  // names the user, so it can be the strongest small shape without
  // competing with the greeting.
  avatar: {
    width: theme.home.avatarSize,
    height: theme.home.avatarSize,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.ink900,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: theme.typography.body.fontSize,
    fontWeight: '600',
    lineHeight: theme.typography.body.lineHeight,
    color: theme.colors.onInk,
  },
  body: {
    ...theme.typography.body,
    color: theme.colors.text,
    textAlign: 'center',
    marginTop: theme.spacing.space100,
  },
  settingsButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.surface,
  },
  settingsButtonPressed: {
    transform: [{ scale: theme.motion.pressScale }],
  },
});
