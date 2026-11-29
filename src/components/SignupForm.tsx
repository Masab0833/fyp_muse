import { useEffect, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../store/AuthContext';
import { theme } from '../theme';
import type { SignupErrors } from '../utils/auth';
import { validateSignup } from '../utils/auth';
import AuthSpinner from './AuthSpinner';
import EmailField from './EmailField';
import NameField from './NameField';
import PasswordField from './PasswordField';
import SignupBackground from './SignupBackground';

// The signup screen: the photo behind, the form in one solid white
// card on top of it, the same treatment as the login screen. Copy
// follows DESIGN.md: sentence case, plain words, errors are reason
// plus fix. No em dashes, no quotes. A new account is added to the
// shared list and can log in during the same session; it lives in
// memory only, since there is no backend yet.
const LOGO_SIZE = 64;
const SPINNER_DELAY = 900;

type SignupFormProps = {
  onSignedUp: (userId: string) => void;
  onBackToLogin: () => void;
};

export default function SignupForm({
  onSignedUp,
  onBackToLogin,
}: SignupFormProps) {
  const { accounts, addAccount } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<SignupErrors>({});
  const [creating, setCreating] = useState(false);
  const emailRef = useRef<ComponentRef<typeof TextInput>>(null);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const submit = () => {
    if (!accounts.ok || creating) {
      return;
    }
    const result = validateSignup(name, email, password, accounts.users);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setCreating(true);
    const user = addAccount(name, email, password);
    timerRef.current = setTimeout(() => {
      onSignedUp(user.id);
    }, SPINNER_DELAY);
  };

  // Editing a field clears that field's error, so a fixed field never
  // keeps showing its old message.
  const onNameChange = (value: string) => {
    setName(value);
    setErrors((current) => ({ ...current, name: undefined }));
  };

  const onEmailChange = (value: string) => {
    setEmail(value);
    setErrors((current) => ({ ...current, email: undefined }));
  };

  const onPasswordChange = (value: string) => {
    setPassword(value);
    setErrors((current) => ({ ...current, password: undefined }));
  };

  if (!accounts.ok) {
    return (
      <SignupBackground>
        <SafeAreaView style={styles.container}>
          <View style={styles.centered}>
            <View testID="signup-card" style={styles.card}>
              <Text style={styles.heading}>Create account</Text>
              <Text style={styles.body}>
                The account list could not be loaded. Close the app and try
                again.
              </Text>
            </View>
          </View>
        </SafeAreaView>
      </SignupBackground>
    );
  }

  if (creating) {
    return (
      <SignupBackground>
        <SafeAreaView style={styles.container}>
          <View style={styles.centered}>
            <View testID="signup-card" style={styles.card}>
              <View style={styles.spinner}>
                <AuthSpinner />
              </View>
            </View>
          </View>
        </SafeAreaView>
      </SignupBackground>
    );
  }

  return (
    <SignupBackground>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboard}
        >
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
          >
            <View testID="signup-card" style={styles.card}>
              <Image
                testID="signup-logo"
                source={require('../../assets/images/logo.png')}
                style={styles.logo}
                accessibilityRole="image"
                accessibilityLabel="SafeSafar logo"
              />
              <Text style={styles.heading}>Create account</Text>

              <NameField
                value={name}
                onChangeText={onNameChange}
                invalid={errors.name !== undefined}
                onSubmitEditing={() => emailRef.current?.focus()}
              />
              {errors.name !== undefined ? (
                <Text
                  testID="name-error"
                  accessibilityLiveRegion="polite"
                  style={styles.error}
                >
                  {errors.name}
                </Text>
              ) : null}

              <EmailField
                value={email}
                onChangeText={onEmailChange}
                invalid={errors.email !== undefined}
                onSubmitEditing={() => passwordRef.current?.focus()}
              />
              {errors.email !== undefined ? (
                <Text
                  testID="email-error"
                  accessibilityLiveRegion="polite"
                  style={styles.error}
                >
                  {errors.email}
                </Text>
              ) : null}

              <PasswordField
                value={password}
                onChangeText={onPasswordChange}
                invalid={errors.password !== undefined}
                inputRef={passwordRef}
                onSubmitEditing={submit}
              />
              {errors.password !== undefined ? (
                <Text
                  testID="password-error"
                  accessibilityLiveRegion="polite"
                  style={styles.error}
                >
                  {errors.password}
                </Text>
              ) : null}

              <Pressable
                testID="create-account-button"
                accessibilityRole="button"
                onPress={submit}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Create account</Text>
              </Pressable>

              <View style={styles.loginRow}>
                <Text style={styles.body}>Already have an account? </Text>
                <Pressable
                  testID="back-to-login-link"
                  accessibilityRole="button"
                  onPress={onBackToLogin}
                >
                  <Text style={styles.link}>Log in</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SignupBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboard: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: theme.spacing.space200,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.space200,
  },
  // One solid white card on the photo, the same as the login card:
  // solid, not frosted glass, so every field stays readable at a
  // glance on a busy photo. All text sits on this card, never on the
  // photo, so contrast is the same token pairs as the plain screen.
  card: {
    width: '100%',
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.large,
    padding: theme.spacing.space200,
  },
  spinner: {
    alignItems: 'center',
    paddingVertical: theme.spacing.space200,
  },
  logo: {
    width: LOGO_SIZE,
    height: LOGO_SIZE,
    alignSelf: 'center',
  },
  heading: {
    ...theme.typography.screenTitle,
    color: theme.colors.text,
    textAlign: 'center',
    marginTop: theme.spacing.space200,
    marginBottom: theme.spacing.space300,
  },
  error: {
    ...theme.typography.secondary,
    color: theme.colors.danger.text,
    marginTop: theme.spacing.space100,
    marginBottom: theme.spacing.space200,
  },
  link: {
    ...theme.typography.body,
    color: theme.colors.link,
  },
  button: {
    backgroundColor: theme.colors.backgroundBrandBold,
    borderRadius: theme.radius.medium,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.space150,
    marginTop: theme.spacing.space200,
    marginBottom: theme.spacing.space300,
  },
  buttonText: {
    ...theme.typography.buttonLabel,
    color: theme.colors.textInverse,
  },
  loginRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    ...theme.typography.body,
    color: theme.colors.text,
    textAlign: 'center',
  },
});
