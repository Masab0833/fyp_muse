import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';
import type { SavedTrip, TripPhoto, TripSafety } from '../types/trip';

// One saved trip on the Home screen: a photo on the left, then the
// places, the dates, and a safety dot plus a word, never colour
// alone. The three levels come from the planner rules spec: Safe
// means no Class 2 advisory covers the trip dates, Watch means a
// Class 1 advisory applies, Alert means a Class 2 advisory covers
// the trip. The photo is decorative, so it is hidden from assistive
// tech: the places text carries the same information.
// The card takes an optional onPress for when trip detail lands:
// with one it is a Pressable with a pressed state, without one it
// is a plain View, so a card never looks tappable and does nothing.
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

// The photos already live in assets/images: the Hunza Valley photo
// is the login background, the Saif-ul-Malook photo is the signup
// background. Static requires must be literal, so the map holds
// them, keyed by the trip's photo field.
const TRIP_PHOTOS: Record<TripPhoto, number> = {
  hunza: require('../../assets/images/login-background.jpg'),
  'saif-ul-malook': require('../../assets/images/signup-background.jpg'),
};

type TripCardProps = {
  trip: SavedTrip;
  onPress?: () => void;
};

export default function TripCard({ trip, onPress }: TripCardProps) {
  const role = SAFETY_ROLE[trip.safety];
  const content = (
    <>
      <Image
        testID={`trip-photo-${trip.id}`}
        source={TRIP_PHOTOS[trip.photo]}
        resizeMode="cover"
        style={styles.photo}
        importantForAccessibility="no"
        accessibilityElementsHidden
      />
      <View style={styles.cardText}>
        <Text style={styles.cardPlaces}>{trip.places}</Text>
        <Text style={styles.cardDates}>{trip.dates}</Text>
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
    </>
  );

  if (onPress === undefined) {
    return (
      <View testID={`trip-card-${trip.id}`} style={styles.card}>
        {content}
      </View>
    );
  }

  return (
    <Pressable
      testID={`trip-card-${trip.id}`}
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed === true ? styles.cardPressed : null,
      ]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // Soft shadow as well as the 1px border: a deliberate deviation
  // from DESIGN.md for the modernised Home, user-approved. The
  // shadow is faint and close, so the card lifts without looking
  // like a modal.
  card: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.home.tripCardRadius,
    padding: theme.spacing.space200,
    marginBottom: theme.spacing.space200,
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.space200,
    shadowColor: theme.home.cardShadow.color,
    shadowOpacity: theme.home.cardShadow.opacity,
    shadowRadius: theme.home.cardShadow.radius,
    shadowOffset: { width: 0, height: theme.home.cardShadow.offsetY },
    elevation: theme.home.cardShadow.elevation,
  },
  cardPressed: {
    opacity: 0.92,
  },
  photo: {
    width: theme.home.tripPhotoSize,
    height: theme.home.tripPhotoSize,
    borderRadius: theme.home.tripPhotoRadius,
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
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: theme.radius.small,
    paddingVertical: theme.spacing.space050,
    paddingHorizontal: theme.spacing.space100,
    gap: theme.spacing.space100,
    marginTop: theme.spacing.space100,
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
