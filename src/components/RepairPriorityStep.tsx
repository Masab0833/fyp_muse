import { useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import type { RepairPriority } from '../types/trip-setup';
import { repairPriorityLabel } from '../utils/trip-setup';

// Setup step 6: "What matters most if something goes wrong?"
// Three big cards, one pick only. The cards carry the label
// only: the user wrote exactly these three, and no description
// was given, so none is invented. A selected card gets a 2px
// brand border and a checkmark at the right, the same selected
// state as the place cards, plus the selected state for
// assistive tech, so selection is never colour alone.
type RepairPriorityStepProps = {
  priority: RepairPriority | null;
  onPriorityChange: (priority: RepairPriority) => void;
};

const REPAIR_PRIORITY_OPTIONS: readonly RepairPriority[] = [
  'cheap',
  'interests',
  'close',
];

export default function RepairPriorityStep({
  priority,
  onPriorityChange,
}: RepairPriorityStepProps) {
  const selectPriority = useCallback(
    (id: RepairPriority) => {
      onPriorityChange(id);
    },
    [onPriorityChange],
  );

  return (
    <View>
      <Text testID="step-heading" style={styles.heading}>
        What matters most if something goes wrong?
      </Text>
      <Text style={styles.subline}>
        If a road is blocked, we&apos;ll protect this first.
      </Text>
      <View style={styles.cards}>
        {REPAIR_PRIORITY_OPTIONS.map((option) => {
          const selected = priority === option;
          const label = repairPriorityLabel(option);
          return (
            <Pressable
              key={option}
              testID={`priority-card-${option}`}
              accessibilityRole="button"
              accessibilityLabel={label}
              accessibilityState={{ selected }}
              onPress={() => selectPriority(option)}
              style={({ pressed }) => [
                styles.card,
                selected ? styles.cardSelected : null,
                pressed ? styles.cardPressed : null,
              ]}
            >
              <Text style={styles.cardLabel}>{label}</Text>
              {selected ? (
                <Ionicons
                  testID={`priority-check-${option}`}
                  name="checkmark-circle"
                  size={28}
                  color={theme.colors.brand}
                />
              ) : null}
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
    marginBottom: theme.spacing.space150,
  },
  subline: {
    ...theme.typography.body,
    color: theme.colors.text,
    marginBottom: theme.spacing.space400,
  },
  cards: {
    gap: theme.spacing.space150,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing.space150,
    minHeight: 72,
    paddingHorizontal: theme.spacing.space200,
    paddingVertical: theme.spacing.space200,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.large,
  },
  cardSelected: {
    borderWidth: 2,
    borderColor: theme.colors.borderSelected,
  },
  cardPressed: {
    opacity: 0.92,
  },
  cardLabel: {
    ...theme.typography.heading,
    color: theme.colors.text,
    flex: 1,
  },
});
