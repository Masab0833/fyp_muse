import { useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';
import type { InterestTag } from '../types/trip-setup';

// Setup step 4: "What do you enjoy?" Six pill chips in a wrapping
// row, so they fit a narrow phone. A tap toggles an interest and
// several can be picked, but at least one is required before Next
// turns blue. These are toggle controls, not decorative tags, so a
// selected chip uses the brand selected state (a brand-blue fill
// with white text) instead of the tag recipe's transparent fill;
// the unselected chip keeps a 1px input border and neutral text.
// The selected state is also exposed to assistive tech, so
// selection is never colour alone. The labels match the dataset's
// category tags, which is what the plan screen will filter on.
type InterestsStepProps = {
  interests: InterestTag[];
  onInterestsChange: (interests: InterestTag[]) => void;
};

const INTEREST_OPTIONS: readonly { id: InterestTag; label: string }[] = [
  { id: 'nature', label: 'Nature' },
  { id: 'adventure', label: 'Adventure' },
  { id: 'culture', label: 'Culture' },
  { id: 'relaxation', label: 'Relaxation' },
  { id: 'food', label: 'Food' },
  { id: 'trekking', label: 'Trekking' },
];

export default function InterestsStep({
  interests,
  onInterestsChange,
}: InterestsStepProps) {
  const toggleInterest = useCallback(
    (id: InterestTag) => {
      onInterestsChange(
        interests.includes(id)
          ? interests.filter((interest) => interest !== id)
          : [...interests, id],
      );
    },
    [interests, onInterestsChange],
  );

  return (
    <View>
      <Text testID="step-heading" style={styles.heading}>
        What do you enjoy?
      </Text>
      <View style={styles.chips}>
        {INTEREST_OPTIONS.map((option) => {
          const selected = interests.includes(option.id);
          return (
            <Pressable
              key={option.id}
              testID={`interest-chip-${option.id}`}
              accessibilityRole="button"
              accessibilityLabel={option.label}
              accessibilityState={{ selected }}
              onPress={() => toggleInterest(option.id)}
              style={({ pressed }) => [
                styles.chip,
                selected ? styles.chipSelected : null,
                pressed ? styles.chipPressed : null,
              ]}
            >
              <Text
                style={selected ? styles.chipTextSelected : styles.chipText}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    ...theme.typography.screenTitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.space400,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.space150,
  },
  chip: {
    minHeight: theme.wizard.interestChipMinHeight,
    paddingHorizontal: theme.spacing.space200,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.borderInput,
    borderRadius: theme.radius.full,
  },
  chipSelected: {
    backgroundColor: theme.colors.backgroundBrandBold,
    borderColor: theme.colors.borderSelected,
  },
  chipPressed: {
    opacity: 0.92,
  },
  chipText: {
    ...theme.typography.buttonLabel,
    color: theme.colors.text,
  },
  chipTextSelected: {
    ...theme.typography.buttonLabel,
    color: theme.colors.textInverse,
  },
});
