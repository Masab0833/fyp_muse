import { useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import type { InterestTag } from '../types/trip-setup';

// Setup step 4: six pill chips in a wrapping row, so they fit a
// narrow phone. A tap toggles an interest and several can be
// picked, but at least one is required before Next turns blue.
// These are toggle controls, not decorative tags: a picked chip is
// an ink fill with a white check glyph, so the pick is never colour
// alone, and the unpicked chip keeps a 1px input border and neutral
// text on the paper page. The labels match the dataset's category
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
                  color={theme.colors.onInk}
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
    borderWidth: 1,
    borderColor: theme.colors.hairline,
    borderRadius: theme.radius.full,
  },
  chipSelected: {
    backgroundColor: theme.colors.ink900,
    borderColor: theme.colors.ink900,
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
    color: theme.colors.textInverse,
  },
});
