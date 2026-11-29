import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';
import type { StartCity } from '../types/trip-setup';
import CityDropdown from './CityDropdown';

// Setup step 1: "Where are you starting from?" One question on
// the screen, a big title like the Home screen, and the city
// dropdown. The heading is the question; the label above the
// field follows the TextField recipe, so the field is never
// labelled by its placeholder alone.
type StartCityStepProps = {
  city: StartCity | null;
  onCityChange: (city: StartCity) => void;
};

export default function StartCityStep({ city, onCityChange }: StartCityStepProps) {
  return (
    <View>
      <Text testID="step-heading" style={styles.heading}>
        Where are you starting from?
      </Text>
      <Text style={styles.label}>Start city</Text>
      <CityDropdown value={city} onSelect={onCityChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    ...theme.typography.screenTitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.space400,
  },
  label: {
    ...theme.typography.caption,
    color: theme.colors.textSubtle,
    marginBottom: theme.spacing.space150,
  },
});
