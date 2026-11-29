import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';
import type { SavedTrip, TripSafety } from '../types/trip';

// One saved trip on the Home screen: the places, the dates, and a
// safety dot plus a word, never colour alone. The three levels come
// from the planner rules spec: Safe means no Class 2 advisory covers
// the trip dates, Watch means a Class 1 advisory applies, Alert
// means a Class 2 advisory covers the trip.
const SAFETY_WORD: Record<TripSafety, string> = {
  safe: 'Safe',
  watch: 'Watch',
  alert: 'Alert',
};

const SAFETY_ROLE = {
  safe: theme.colors.success,
  watch: theme.colors.warning,
  alert: theme.colors.danger,
} as const;

export default function TripCard({ trip }: { trip: SavedTrip }) {
  const role = SAFETY_ROLE[trip.safety];
  return (
    <View testID={`trip-card-${trip.id}`} style={styles.card}>
      <View style={styles.cardText}>
        <Text style={styles.cardPlaces}>{trip.places}</Text>
        <Text style={styles.cardDates}>{trip.dates}</Text>
      </View>
      <View
        testID={`trip-safety-${trip.id}`}
        style={[
          styles.safety,
          { backgroundColor: role.background, borderColor: role.border },
        ]}
      >
        <View
          style={[styles.dot, { backgroundColor: role.icon }]}
          accessibilityElementsHidden
        />
        <Text style={[styles.safetyWord, { color: role.textBolder }]}>
          {SAFETY_WORD[trip.safety]}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.large,
    padding: theme.spacing.space200,
    marginBottom: theme.spacing.space200,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.space200,
  },
  cardText: {
    flex: 1,
    flexShrink: 1,
  },
  cardPlaces: {
    ...theme.typography.heading,
    color: theme.colors.text,
  },
  cardDates: {
    ...theme.typography.secondary,
    color: theme.colors.textSubtle,
    marginTop: theme.spacing.space050,
  },
  // Lozenge from DESIGN.md: semantic background, a visible 1px
  // border, role text, and the dot beside the word, so the status
  // is never colour alone.
  safety: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: theme.radius.small,
    paddingVertical: theme.spacing.space050,
    paddingHorizontal: theme.spacing.space100,
    gap: theme.spacing.space100,
    flexShrink: 0,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: theme.radius.full,
  },
  safetyWord: {
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '500',
    lineHeight: theme.typography.caption.lineHeight,
  },
});
