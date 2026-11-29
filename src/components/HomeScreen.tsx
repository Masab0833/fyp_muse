import { useCallback } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../store/AuthContext';
import { theme } from '../theme';
import type { SavedTrip } from '../types/trip';
import { SAMPLE_TRIPS } from '../data/sample-trips';
import { firstNameOf } from '../utils/user';
import TripCard from './TripCard';

// The Home screen: the first thing a user sees after logging in.
// Greeting from the signed-in account, one big "Plan a trip"
// button, then the saved trips as small cards. Each card shows the
// places, the dates, and a safety dot plus a word, never colour
// alone. The trips come from the sample list until trip setup
// stores real ones; pass trips in to show a different list, and
// pass an empty list for the empty state.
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

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        testID="trips-list"
        data={trips}
        keyExtractor={(trip) => trip.id}
        renderItem={renderTrip}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <Text testID="greeting" style={styles.heading}>
                {greeting}
              </Text>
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

            <Pressable
              testID="plan-trip-button"
              accessibilityRole="button"
              onPress={onPlanTrip}
              style={styles.planButton}
            >
              <Text style={styles.planButtonText}>Plan a trip</Text>
            </Pressable>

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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.space200,
  },
  listContent: {
    paddingHorizontal: theme.spacing.space200,
    paddingTop: theme.spacing.space200,
    // Room for the floating tab bar, so the last card is never
    // hidden behind it.
    paddingBottom: theme.tabs.contentBottomPadding,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.space300,
  },
  heading: {
    ...theme.typography.screenTitle,
    color: theme.colors.text,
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
    marginTop: theme.spacing.space400,
    marginBottom: theme.spacing.space200,
  },
  empty: {
    alignItems: 'center',
    paddingTop: theme.spacing.space400,
  },
  emptyHeading: {
    ...theme.typography.sectionTitle,
    color: theme.colors.text,
  },
  emptyBody: {
    ...theme.typography.body,
    color: theme.colors.textSubtle,
    marginTop: theme.spacing.space100,
    marginBottom: theme.spacing.space300,
  },
});
