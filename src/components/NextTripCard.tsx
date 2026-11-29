import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import type { SavedTrip } from '../types/trip';
import StatusLozenge from './StatusLozenge';
import { TRIP_PHOTOS } from './tripPhotos';

// The next trip, as a dark display card at the top of Home. This is
// the app's promise in one glance: where the trip goes, when, and
// how safe those dates are.
//
// It is deliberately NOT the plan button. It used to carry the whole
// hero as a tap target labelled "Plan a trip" even when it showed a
// trip, which made the card's job ambiguous and left "Plan a trip"
// with no visible control of its own. Now the card shows the trip
// and opens it (onPress is optional, so a card with nowhere to go
// never looks tappable); the always-visible plan button lives in
// HomeScreen above this card.
//
// With no trip, the card shows the empty version: same dark surface
// and photo, a headline instead of a trip, no tap target.
type NextTripCardProps = {
  trip?: SavedTrip;
  onPress?: () => void;
};

export default function NextTripCard({ trip, onPress }: NextTripCardProps) {
  const hasTrip = trip !== undefined;

  const content = (
    <>
      <Image
        testID={hasTrip ? `trip-photo-${trip.id}` : undefined}
        source={
          hasTrip
            ? TRIP_PHOTOS[trip.photo]
            : require('../../assets/images/login-background.jpg')
        }
        resizeMode="cover"
        style={styles.photo}
        importantForAccessibility="no"
        accessibilityElementsHidden
      />
      <View style={styles.scrim} />

      <View style={styles.topRow}>
        {hasTrip ? (
          <StatusLozenge safety={trip.safety} tone="ink" testID={`trip-safety-${trip.id}`} />
        ) : (
          <View style={styles.eyebrow}>
            <Ionicons
              name="compass-outline"
              size={14}
              color={theme.colors.onInkSubtle}
            />
            <Text style={styles.eyebrowText}>SafeSafar</Text>
          </View>
        )}
        {hasTrip && onPress !== undefined ? (
          <View style={styles.chevron}>
            <Ionicons
              name="arrow-forward"
              size={20}
              color={theme.colors.ink950}
            />
          </View>
        ) : null}
      </View>

      <View style={styles.bottom}>
        <Text style={styles.kicker}>
          {hasTrip ? 'Next trip' : 'Nothing planned yet'}
        </Text>
        <Text style={styles.title} numberOfLines={2}>
          {hasTrip ? trip.places : 'Your next trip starts here'}
        </Text>
        <Text style={styles.meta}>
          {hasTrip
            ? `${trip.dates} · ${trip.days} days`
            : 'Pick a city, dates and places. We check the roads for you.'}
        </Text>
        {hasTrip ? (
          <Text style={styles.sampleNote}>Safety checks are sample data</Text>
        ) : null}
      </View>
    </>
  );

  if (!hasTrip || onPress === undefined) {
    return (
      <View testID="next-trip-card" style={styles.card}>
        {content}
      </View>
    );
  }

  return (
    <Pressable
      testID="next-trip-card"
      accessibilityRole="button"
      accessibilityLabel={`Next trip: ${trip.places}, ${trip.dates}`}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed ? styles.cardPressed : null,
      ]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: theme.home.heroHeight,
    borderRadius: theme.radius.surface,
    overflow: 'hidden',
    backgroundColor: theme.colors.ink950,
    shadowColor: theme.elevation.overlay.color,
    shadowOpacity: theme.elevation.overlay.opacity,
    shadowRadius: theme.elevation.overlay.radius,
    shadowOffset: { width: 0, height: theme.elevation.overlay.offsetY },
    elevation: theme.elevation.overlay.elevation,
  },
  cardPressed: {
    transform: [{ scale: 0.985 }],
  },
  photo: {
    ...StyleSheet.absoluteFill,
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: theme.colors.ink950,
    opacity: theme.home.heroScrimOpacity,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    padding: theme.home.headerGap,
  },
  eyebrow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.space050,
    backgroundColor: theme.colors.ink700,
    borderWidth: 1,
    borderColor: theme.colors.ink500,
    borderRadius: theme.radius.full,
    paddingVertical: theme.spacing.space050,
    paddingHorizontal: theme.spacing.space100,
  },
  eyebrowText: {
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
    lineHeight: theme.typography.caption.lineHeight,
    color: theme.colors.onInk,
  },
  chevron: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.onInk,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottom: {
    marginTop: 'auto',
    padding: theme.home.headerGap,
    paddingTop: theme.spacing.space100,
  },
  kicker: {
    ...theme.typography.caption,
    fontWeight: '600',
    color: theme.colors.onInkSubtle,
    marginBottom: theme.spacing.space050,
  },
  title: {
    ...theme.typography.sectionTitle,
    color: theme.colors.onInk,
  },
  meta: {
    ...theme.typography.secondary,
    color: theme.colors.onInkSubtle,
    marginTop: theme.spacing.space050,
  },
  sampleNote: {
    ...theme.typography.caption,
    color: theme.colors.onInkMuted,
    marginTop: theme.spacing.space100,
  },
});
