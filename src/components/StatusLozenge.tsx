import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import type { TripSafety } from '../types/trip';

// The safety lozenge, shared by the Home hero and the trip cards so
// the same trip status never renders two different ways. Status is
// never colour alone: a role icon, the word, and a filled tint. This
// is the one place vivid colour is allowed outside brand blue, and
// it means exactly one thing: how safe the trip is for its dates.
export const SAFETY_WORD: Record<TripSafety, string> = {
  safe: 'Safe',
  watch: 'Watch',
  alert: 'Alert',
};

const SAFETY_ROLE = {
  safe: theme.colors.success,
  watch: theme.colors.warning,
  alert: theme.colors.danger,
} as const;

const SAFETY_ICON: Record<TripSafety, 'checkmark-circle' | 'alert-circle' | 'warning'> =
  {
    safe: 'checkmark-circle',
    watch: 'alert-circle',
    alert: 'warning',
  };

type StatusLozengeProps = {
  safety: TripSafety;
  // On ink chrome the tint disappears into the dark, so the hero
  // uses the ink tone: the role icon keeps its colour, and the word
  // sits in on-ink white. Colour is never the only signal either way.
  tone?: 'light' | 'ink';
  testID?: string;
};

export default function StatusLozenge({
  safety,
  tone = 'light',
  testID,
}: StatusLozengeProps) {
  const role = SAFETY_ROLE[safety];
  const isInk = tone === 'ink';
  return (
    <View
      testID={testID}
      style={[
        styles.lozenge,
        isInk
          ? styles.lozengeInk
          : { backgroundColor: role.background, borderColor: role.border },
      ]}
    >
      <Ionicons
        name={SAFETY_ICON[safety]}
        size={14}
        color={isInk ? role.icon : role.textBolder}
      />
      <Text
        style={[
          styles.word,
          isInk ? styles.wordInk : { color: role.textBolder },
        ]}
      >
        {SAFETY_WORD[safety]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  lozenge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: theme.radius.full,
    paddingVertical: theme.spacing.space050,
    paddingHorizontal: theme.spacing.space100,
    gap: theme.spacing.space050,
  },
  lozengeInk: {
    backgroundColor: theme.colors.ink600,
    borderColor: theme.colors.ink500,
  },
  word: {
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
    lineHeight: theme.typography.caption.lineHeight,
  },
  wordInk: {
    color: theme.colors.onInk,
  },
});
