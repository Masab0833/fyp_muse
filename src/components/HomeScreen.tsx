import { useCallback, useEffect } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useAuth } from '../store/AuthContext';
import { theme } from '../theme';
import type { SavedTrip } from '../types/trip';
import { SAMPLE_TRIPS } from '../data/sample-trips';
import { todayLine } from '../utils/date';
import { firstNameOf, initialsOf } from '../utils/user';
import PlanTripHero from './PlanTripHero';
import TripCard from './TripCard';

// The Home screen: the first thing a user sees after logging in.
// A big greeting with the date and an avatar, a photo hero card
// for Plan a trip, then the saved trips as photo cards. Each card
// shows the places, the dates, and a safety dot plus a word, never
// colour alone. The trips come from the sample list until trip
// setup stores real ones; pass trips in to show a different list,
// and pass an empty list for the empty state. The screen fades in
// gently on open, and stays still with reduced motion on.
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
  // has captured it, so the assignment must precede the capture
  // (TabBar's effects assign before its derived values read, the
  // same way). With reduced motion the duration is 0, so the
  // screen appears at once instead of fading.
  useEffect(() => {
    fade.value = withTiming(1, {
      duration: reduceMotion ? 0 : theme.motion.duration.xlong,
    });
  }, [fade, reduceMotion]);

  const fadeStyle = useAnimatedStyle(() => ({ opacity: fade.value }));

  const renderTrip = useCallback(
    ({ item }: { item: SavedTrip }) => <TripCard trip={item} />,
    [],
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

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View testID="home-fade" style={[styles.fade, fadeStyle]}>
        <FlatList
          testID="trips-list"
          data={trips}
          keyExtractor={(trip) => trip.id}
          renderItem={renderTrip}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View>
              <View style={styles.header}>
                <View style={styles.greetingBlock}>
                  <Text testID="greeting" style={styles.heading}>
                    {greeting}
                  </Text>
                  <Text testID="today-date" style={styles.date}>
                    {todayLine(new Date())}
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
                        size={24}
                        color={theme.colors.textInverse}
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
                    style={styles.settingsButton}
                  >
                    <Ionicons
                      name="settings-outline"
                      size={24}
                      color={theme.colors.text}
                    />
                  </Pressable>
                </View>
              </View>

              <PlanTripHero onPress={onPlanTrip} />

              <Text style={styles.sectionTitle}>Your trips</Text>
            </View>
          }
          ListEmptyComponent={
            <View testID="empty-trips" style={styles.empty}>
              <Text style={styles.emptyHeading}>No trips yet</Text>
              <Text style={styles.emptyBody}>Plan your first one.</Text>
              <Pressable
                testID="empty-plan-trip-button"
                accessibilityRole="button"
                onPress={onPlanTrip}
                style={styles.planButton}
              >
                <Text style={styles.planButtonText}>Plan a trip</Text>
              </Pressable>
            </View>
          }
        />
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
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
    paddingTop: theme.spacing.space300,
    // Room for the floating tab bar, so the last card is never
    // hidden behind it.
    paddingBottom: theme.tabs.contentBottomPadding,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.space400,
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
  heading: {
    ...theme.typography.screenTitle,
    color: theme.colors.text,
  },
  date: {
    ...theme.typography.secondary,
    color: theme.colors.textSubtle,
    marginTop: theme.spacing.space050,
  },
  // Brand-blue circle with the user's initials, white on blue.
  // Decorative: the greeting already says the name, so it is
  // hidden from assistive tech.
  avatar: {
    width: theme.home.avatarSize,
    height: theme.home.avatarSize,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.backgroundBrandBold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...theme.typography.buttonLabel,
    color: theme.colors.textInverse,
  },
  body: {
    ...theme.typography.body,
    color: theme.colors.text,
    textAlign: 'center',
    marginTop: theme.spacing.space100,
  },
  settingsButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  planButton: {
    backgroundColor: theme.colors.backgroundBrandBold,
    borderRadius: theme.radius.medium,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.space150,
  },
  planButtonText: {
    ...theme.typography.buttonLabel,
    color: theme.colors.textInverse,
  },
  sectionTitle: {
    ...theme.typography.sectionTitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.space200,
  },
  empty: {
    alignItems: 'center',
    paddingTop: theme.spacing.space400,
  },
  emptyHeading: {
    ...theme.typography.screenTitle,
    color: theme.colors.text,
  },
  emptyBody: {
    ...theme.typography.body,
    color: theme.colors.textSubtle,
    marginTop: theme.spacing.space100,
    marginBottom: theme.spacing.space300,
  },
});
