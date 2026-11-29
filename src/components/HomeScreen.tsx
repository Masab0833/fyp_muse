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
import QuickActions from './QuickActions';
import SectionHeading from './SectionHeading';
import TripCard from './TripCard';

// The Home screen: the first thing a user sees after logging in.
//
// The layout follows the grammar of the reference travel apps the
// user pointed at: greeting and avatar, a row of circular shortcut
// buttons, then the next trip as a large photo card, then the other
// trips. Big type leads, everything else is small, and the space
// between blocks does the separating rather than borders or heavy
// shadows.
//
// The plan action is both the solid first quick action and the
// shortcut button on the empty state, so it is always visible in the
// first screenful and never competes with a card for the tap.
//
// The trips come from the sample list until trip setup stores real
// ones; pass trips in to show a different list, and pass an empty
// list for the empty state.
type HomeScreenProps = {
  trips?: SavedTrip[];
  onPlanTrip: () => void;
  onOpenSettings: () => void;
  onOpenMyTrips: () => void;
  onOpenAlerts: () => void;
  onOpenPlaces: () => void;
};

export default function HomeScreen({
  trips = SAMPLE_TRIPS,
  onPlanTrip,
  onOpenSettings,
  onOpenMyTrips,
  onOpenAlerts,
  onOpenPlaces,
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
  const initials = initialsOf(currentUser?.name ?? '');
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
                        size={20}
                        color={theme.colors.brand}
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
                      size={20}
                      color={theme.colors.text}
                    />
                  </Pressable>
                </View>
              </View>

              <View style={styles.quickActions}>
                <QuickActions
                  actions={[
                    {
                      key: 'plan',
                      label: 'Plan a trip',
                      icon: 'add',
                      onPress: onPlanTrip,
                      primary: true,
                    },
                    {
                      key: 'places',
                      label: 'Places',
                      icon: 'location-outline',
                      onPress: onOpenPlaces,
                    },
                    {
                      key: 'trips',
                      label: 'My trips',
                      icon: 'map-outline',
                      onPress: onOpenMyTrips,
                    },
                    {
                      key: 'alerts',
                      label: 'Alerts',
                      icon: 'notifications-outline',
                      onPress: onOpenAlerts,
                    },
                  ]}
                />
              </View>

              {nextTrip !== undefined ? (
                <View style={styles.nextTripBlock}>
                  <SectionHeading
                    title="Next trip"
                    action={{ label: 'Plan a new trip', onPress: onPlanTrip }}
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
  // what makes a layout look unhurried.
  listContent: {
    paddingHorizontal: theme.home.screenMargin,
    paddingTop: theme.spacing.space150,
    paddingBottom: theme.tabs.contentBottomPadding,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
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
    fontWeight: '500',
    color: theme.colors.textMuted,
    marginBottom: theme.spacing.space050,
  },
  heading: {
    ...theme.typography.display,
    color: theme.colors.text,
  },
  // A soft brand disc with brand initials: quiet next to the
  // greeting, and readable at 42pt.
  avatar: {
    width: theme.home.avatarSize,
    height: theme.home.avatarSize,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.brandSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: theme.typography.bodySmall.fontSize,
    fontWeight: '600',
    lineHeight: theme.typography.bodySmall.lineHeight,
    color: theme.colors.brand,
  },
  body: {
    ...theme.typography.body,
    color: theme.colors.text,
    textAlign: 'center',
    marginTop: theme.spacing.space100,
  },
  settingsButton: {
    width: 42,
    height: 42,
    borderRadius: theme.radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.muted,
  },
  settingsButtonPressed: {
    transform: [{ scale: theme.motion.pressScale }],
  },
  quickActions: {
    marginBottom: theme.spacing.space400,
  },
  nextTripBlock: {
    marginBottom: theme.spacing.space300,
  },
});
