import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

// The Plan a trip hero on the Home screen: the Hunza photo with
// the same blanket scrim the auth screens use, so the white label
// holds its contrast. The label sits at the bottom, with a
// chevron. Tapping it opens the trip setup flow.
export default function PlanTripHero({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      testID="plan-trip-button"
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.heroCard,
        pressed === true ? styles.heroCardPressed : null,
      ]}
    >
      <Image
        source={require('../../assets/images/login-background.jpg')}
        resizeMode="cover"
        style={styles.heroPhoto}
        importantForAccessibility="no"
        accessibilityElementsHidden
      />
      <View style={styles.heroScrim} />
      <View style={styles.heroContent}>
        <Text style={styles.heroText}>Plan a trip</Text>
        <Ionicons
          name="chevron-forward"
          size={24}
          color={theme.colors.textInverse}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    height: theme.home.heroCardHeight,
    borderRadius: theme.home.heroCardRadius,
    overflow: 'hidden',
    marginBottom: theme.spacing.space400,
  },
  heroCardPressed: {
    opacity: 0.92,
  },
  heroPhoto: {
    ...StyleSheet.absoluteFill,
  },
  heroScrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: theme.colors.blanket,
    opacity: theme.home.heroScrimOpacity,
  },
  heroContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    padding: theme.spacing.space200,
  },
  heroText: {
    ...theme.typography.heading,
    color: theme.colors.textInverse,
  },
});
