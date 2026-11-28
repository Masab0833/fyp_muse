import { useState } from 'react';
import type { ComponentRef, RefObject } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { theme } from '../theme';

// The password field: visible label, hidden text, and a Show/Hide
// toggle inside the field. The toggle is plain text, not a drawn eye:
// the app has no icon set, and a word is clearer than a shape here.
// Owns its own focus ring and visibility state.
type PasswordFieldProps = {
  value: string;
  onChangeText: (value: string) => void;
  invalid: boolean;
  inputRef: RefObject<ComponentRef<typeof TextInput> | null>;
  onSubmitEditing: () => void;
};

export default function PasswordField({
  value,
  onChangeText,
  invalid,
  inputRef,
  onSubmitEditing,
}: PasswordFieldProps) {
  const [focused, setFocused] = useState(false);
  const [shown, setShown] = useState(false);
  return (
    <>
      <Text nativeID="password-label" style={styles.label}>
        Password
      </Text>
      <View
        style={[
          styles.box,
          focused && styles.inputFocused,
          invalid && styles.inputInvalid,
        ]}
      >
        <TextInput
          ref={inputRef}
          testID="password-field"
          accessibilityLabelledBy="password-label"
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          secureTextEntry={!shown}
          textContentType="password"
          autoComplete="password"
          returnKeyType="go"
          onSubmitEditing={onSubmitEditing}
          placeholder="Your password"
          placeholderTextColor={theme.colors.textSubtlest}
        />
        <Pressable
          testID="password-toggle"
          accessibilityLabel={shown ? 'Hide password' : 'Show password'}
          accessibilityRole="button"
          onPress={() => setShown((current) => !current)}
          style={styles.toggle}
        >
          <Text style={styles.toggleText}>{shown ? 'Hide' : 'Show'}</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  label: {
    ...theme.typography.caption,
    color: theme.colors.textSubtle,
    marginBottom: theme.spacing.space100,
  },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.borderInput,
    borderRadius: theme.radius.medium,
    minHeight: 48,
    paddingLeft: theme.spacing.space150,
    marginBottom: theme.spacing.space200,
  },
  input: {
    ...theme.typography.body,
    color: theme.colors.text,
    flex: 1,
    minHeight: 48,
  },
  inputFocused: {
    borderWidth: 2,
    borderColor: theme.colors.borderFocused,
  },
  inputInvalid: {
    borderColor: theme.colors.danger.border,
  },
  toggle: {
    minWidth: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.space150,
  },
  toggleText: {
    ...theme.typography.body,
    color: theme.colors.link,
  },
});
