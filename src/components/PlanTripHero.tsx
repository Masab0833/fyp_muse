import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import type { SavedTrip } from '../types/trip';
import StatusLozenge from './StatusLozenge';
import { TRIP_PHOTOS } from './tripPhotos';

// The Home hero: the next trip, featured as a dark conditions card.
// This is the app's whole promise in one glance: where the trip
// goes, when, and how safe those dates are. Because the hero shows
// the next trip, Home does not repeat it as a card below; the list
// carries the trips after it, so nothing appears twice on screen.
//
// With no trip, the hero becomes the call to plan one: the same
// dark card and photo, a headline instead of a trip. A fresh
// install still opens on one strong, obvious next step.

type PlanTripHeroProps = {
  trip?: SavedTrip;
  onPress: () => void;
};

export default function PlanTripHero({ trip, onPress }: PlanTripHeroProps) {
  const hasTrip = trip !== undefined;
  return (
    <Pressable
      testID="plan-trip-button"
      accessibilityRole="button"
      accessibilityLabel={
        hasTrip
          ? `Next trip: ${trip.places}, ${trip.dates}`
          : 'Plan a trip'
      }
      onPress={onPress}
      style={({ pressed }) => [
        styles.hero,
        pressed ? styles.heroPressed : null,
      ]}
    >
      <Image
        testID={trip !== undefined ? `trip-photo-${trip.id}` : undefined}
        source={
          trip !== undefined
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
          <StatusLozenge
            safety={trip.safety}
            tone="ink"
            testID={`trip-safety-${trip.id}`}
          />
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
        <View style={styles.chevron}>
          <Ionicons
            name="arrow-forward"
            size={20}
            color={theme.colors.ink950}
          />
        </View>
      </View>

      <View style={styles.bottom}>
        <Text style={styles.kicker}>
          {hasTrip ? 'Next trip' : 'Nothing planned yet'}
        </Text>
        <Text style={styles.title} numberOfLines={2}>
          {hasTrip ? trip.places : 'Plan a trip'}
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
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: theme.home.heroHeight,
    borderRadius: theme.radius.surface,
    overflow: 'hidden',
    marginBottom: theme.spacing.space400,
    backgroundColor: theme.colors.ink950,
    shadowColor: theme.elevation.overlay.color,
    shadowOpacity: theme.elevation.overlay.opacity,
    shadowRadius: theme.elevation.overlay.radius,
    shadowOffset: { width: 0, height: theme.elevation.overlay.offsetY },
    elevation: theme.elevation.overlay.elevation,
  },
  heroPressed: {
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
  // The action disc: white on the dark photo, so the next step is
  // unmissable and the arrow reads at a glance.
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
