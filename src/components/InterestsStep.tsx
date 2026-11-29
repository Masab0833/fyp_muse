import { useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import type { InterestTag } from '../types/trip-setup';

// Setup step 4: six pill chips in a wrapping row, so they fit a
// narrow phone. A tap toggles an interest and several can be
// picked, but at least one is required before Next turns blue.
// These are toggle controls: a picked chip is a brand tint with a
// brand check glyph and a brand hairline, so the pick is never colour
// alone, and the unpicked chip is a white pill on the canvas. The labels match the dataset's category
// tags, which is what the plan screen will filter on.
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
              {selected ? (
                <Ionicons
                  name="checkmark"
                  size={16}
                  color={theme.colors.brand}
                />
              ) : null}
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
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.space150,
  },
  chip: {
    flexDirection: 'row',
    gap: theme.spacing.space050,
    minHeight: theme.wizard.interestChipMinHeight,
    paddingHorizontal: theme.spacing.space200,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.full,
    shadowColor: theme.elevation.control.color,
    shadowOpacity: theme.elevation.control.opacity,
    shadowRadius: theme.elevation.control.radius,
    shadowOffset: { width: 0, height: theme.elevation.control.offsetY },
    elevation: theme.elevation.control.elevation,
  },
  chipSelected: {
    backgroundColor: theme.colors.brandSoft,
    shadowOpacity: 0,
    elevation: 0,
  },
  chipPressed: {
    transform: [{ scale: theme.motion.pressScale }],
  },
  chipText: {
    ...theme.typography.buttonLabel,
    color: theme.colors.text,
  },
  chipTextSelected: {
    ...theme.typography.buttonLabel,
    color: theme.colors.brand,
  },
});
