import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import type { SavedTrip } from '../types/trip';
import ShadowCard from './ShadowCard';
import StatusLozenge from './StatusLozenge';
import { TRIP_PHOTOS } from './tripPhotos';

// The next trip, as a white card with a photo across the top and a
// soft shadow under the whole card. The photo carries the trip's
// identity, the safety lozenge sits on the photo as a frosted pill,
// and the dates and length are stated once underneath. It is the
// most important card on Home, so it is the largest.
//
// It is deliberately NOT the plan button: the card opens the trip,
// and the plan action has its own button under the greeting. With
// no trip, the card is a designed empty card that says so, with no
// photograph and no tap target.
type NextTripCardProps = {
  trip?: SavedTrip;
  onPress?: () => void;
};

export default function NextTripCard({ trip, onPress }: NextTripCardProps) {
  if (trip === undefined) {
    return (
      <ShadowCard testID="next-trip-card" padding={0} style={styles.card}>
        <View style={styles.emptyBody}>
          <View style={styles.emptyIcon} accessibilityElementsHidden>
            <Ionicons
              name="map-outline"
              size={22}
              color={theme.colors.brand}
            />
          </View>
          <Text style={styles.emptyTitle}>No trip planned yet</Text>
          <Text style={styles.emptyMeta}>
            Plan one and SafeSafar checks the roads before you go.
          </Text>
        </View>
      </ShadowCard>
    );
  }

  const content = (
    <>
      <View style={styles.photoWrap}>
        <Image
          testID={`trip-photo-${trip.id}`}
          source={TRIP_PHOTOS[trip.photo]}
          resizeMode="cover"
          style={styles.photo}
          importantForAccessibility="no"
          accessibilityElementsHidden
        />
        <View style={styles.lozengeWrap}>
          <StatusLozenge
            safety={trip.safety}
            tone="photo"
            testID={`trip-safety-${trip.id}`}
          />
        </View>
      </View>
      <View style={styles.body}>
        <Text style={styles.kicker}>Next trip</Text>
        <Text style={styles.title} numberOfLines={2}>
          {trip.places}
        </Text>
        <Text style={styles.meta}>
          {`${trip.dates} · ${trip.days} days`}
        </Text>
        <Text style={styles.sampleNote}>Safety checks are sample data</Text>
      </View>
    </>
  );

  if (onPress === undefined) {
    return (
      <ShadowCard testID="next-trip-card" padding={0} style={styles.card}>
        {content}
      </ShadowCard>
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
        styles.cardShadow,
        pressed ? styles.cardPressed : null,
      ]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: 'hidden',
  },
  cardShadow: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.surface,
    shadowColor: theme.elevation.card.color,
    shadowOpacity: theme.elevation.card.opacity,
    shadowRadius: theme.elevation.card.radius,
    shadowOffset: { width: 0, height: theme.elevation.card.offsetY },
    elevation: theme.elevation.card.elevation,
  },
  cardPressed: {
    transform: [{ scale: 0.985 }],
  },
  photoWrap: {
    height: theme.home.nextTripPhotoHeight,
    backgroundColor: theme.colors.surfaceSunken,
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  lozengeWrap: {
    position: 'absolute',
    top: theme.spacing.space150,
    left: theme.spacing.space150,
  },
  body: {
    padding: theme.spacing.space200,
  },
  kicker: {
    ...theme.typography.label,
    color: theme.colors.textMuted,
  },
  title: {
    ...theme.typography.sectionTitle,
    color: theme.colors.text,
    marginTop: theme.spacing.space050,
  },
  meta: {
    ...theme.typography.secondary,
    color: theme.colors.textSubtle,
    marginTop: theme.spacing.space050,
  },
  sampleNote: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    marginTop: theme.spacing.space100,
  },
  emptyBody: {
    padding: theme.spacing.space300,
    gap: theme.spacing.space050,
  },
  emptyIcon: {
    width: 44,
    height: 44,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.brandSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.space100,
  },
  emptyTitle: {
    ...theme.typography.heading,
    color: theme.colors.text,
  },
  emptyMeta: {
    ...theme.typography.bodySmall,
    color: theme.colors.textSubtle,
  },
});
