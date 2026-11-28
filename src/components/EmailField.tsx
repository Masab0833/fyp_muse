import { useState } from 'react';
import { StyleSheet, Text, TextInput } from 'react-native';
import { theme } from '../theme';

// The email field: visible label above the field, never placeholder
// as label, per DESIGN.md. Owns its own focus ring.
type EmailFieldProps = {
  value: string;
  onChangeText: (value: string) => void;
  invalid: boolean;
  onSubmitEditing: () => void;
};

export default function EmailField({
  value,
  onChangeText,
  invalid,
  onSubmitEditing,
}: EmailFieldProps) {
  const [focused, setFocused] = useState(false);
  return (
    <>
      <Text nativeID="email-label" style={styles.label}>
        Email
      </Text>
      <TextInput
        testID="email-field"
        accessibilityLabelledBy="email-label"
        style={[
          styles.input,
          focused && styles.inputFocused,
          invalid && styles.inputInvalid,
        ]}
        value={value}
        onChangeText={onChangeText}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="emailAddress"
        autoComplete="email"
        returnKeyType="next"
        onSubmitEditing={onSubmitEditing}
        placeholder="name@example.com"
        placeholderTextColor={theme.colors.textSubtlest}
      />
    </>
  );
}

const styles = StyleSheet.create({
  label: {
    ...theme.typography.caption,
    color: theme.colors.textSubtle,
    marginBottom: theme.spacing.space100,
  },
  input: {
    ...theme.typography.body,
    color: theme.colors.text,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.borderInput,
    borderRadius: theme.radius.medium,
    minHeight: 48,
    paddingHorizontal: theme.spacing.space150,
    marginBottom: theme.spacing.space200,
  },
  inputFocused: {
    borderWidth: 2,
    borderColor: theme.colors.borderFocused,
  },
  inputInvalid: {
    borderColor: theme.colors.danger.border,
  },
});
