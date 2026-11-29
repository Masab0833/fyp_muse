import { Pressable, StyleSheet, Text } from 'react-native';
import { theme } from '../theme';

// The app's primary button, in one place: brand blue, white label,
// control radius, 56 tall. Blue is brand action, not chrome: the Ink
// direction keeps ink for surfaces (navbar, hero, wizard band) and
// reserves vivid colour for the safety roles and the one primary
// action on a screen. Disabled is a warm neutral fill with the
// disabled label token, which still clears 3:1; a disabled button is
// exempt from the AA floor, but readable beats grey-on-grey.
type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  testID?: string;
  accessibilityLabel?: string;
};

export default function PrimaryButton({
  label,
  onPress,
  disabled = false,
  testID,
  accessibilityLabel,
}: PrimaryButtonProps) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        disabled ? styles.buttonDisabled : null,
        pressed && !disabled ? styles.buttonPressed : null,
      ]}
    >
      <Text
        style={[styles.label, disabled ? styles.labelDisabled : null]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: theme.wizard.nextButtonHeight,
    backgroundColor: theme.colors.backgroundBrandBold,
    borderRadius: theme.radius.control,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.space200,
  },
  buttonDisabled: {
    backgroundColor: theme.wizard.nextDisabledBackground,
  },
  buttonPressed: {
    opacity: 0.92,
    transform: [{ scale: theme.motion.pressScale }],
  },
  label: {
    ...theme.typography.buttonLabel,
    color: theme.colors.textInverse,
  },
  labelDisabled: {
    color: theme.wizard.nextDisabledText,
  },
});
