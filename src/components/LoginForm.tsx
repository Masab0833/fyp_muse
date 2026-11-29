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
import { checkLogin } from '../utils/auth';
import AuthSpinner from './AuthSpinner';
import EmailField from './EmailField';
import LoginBackground from './LoginBackground';
import PasswordField from './PasswordField';

// The login screen: the Hunza Valley photo behind, the form in one
// solid white card on top of it. Copy follows DESIGN.md: sentence case,
// plain words, errors are reason plus fix. No em dashes, no quotes.
// Behaviour is unchanged: same validation, same error line, same 900ms
// spinner on success.
const LOGO_SIZE = 64;
const ERROR_MESSAGE = 'Email or password is wrong. Try again.';
const SPINNER_DELAY = 900;

type LoginFormProps = {
  onLoggedIn: (userId: string) => void;
  onCreateAccount: () => void;
};

export default function LoginForm({
  onLoggedIn,
  onCreateAccount,
}: LoginFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginFailed, setLoginFailed] = useState(false);
  const [checking, setChecking] = useState(false);
  // The account list comes from the shared store at the root: the
  // signup screen adds to this same list, so a new account can log in
  // during the same session. A corrupt bundled file still lands on
  // the designed error view below instead of a crash.
  const { accounts } = useAuth();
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
    if (!accounts.ok || checking) {
      return;
    }
    const result = checkLogin(email, password, accounts.users);
    if (!result.ok) {
      setLoginFailed(true);
      return;
    }
    setLoginFailed(false);
    setChecking(true);
    timerRef.current = setTimeout(() => {
      onLoggedIn(result.user.id);
    }, SPINNER_DELAY);
  };

  // Reset needs a backend, so this link does nothing for now. The
  // reset flow is a later task; the link stays visible so the screen
  // already reads the way it will when the flow exists.
  const onForgotPassword = () => {};

  const onEmailChange = (value: string) => {
    setEmail(value);
    setLoginFailed(false);
  };

  const onPasswordChange = (value: string) => {
    setPassword(value);
    setLoginFailed(false);
  };

  if (!accounts.ok) {
    return (
      <LoginBackground>
        <SafeAreaView style={styles.container}>
          <View style={styles.centered}>
            <View testID="login-card" style={styles.card}>
              <Text style={styles.heading}>Welcome back</Text>
              <Text style={styles.body}>
                The login list could not be loaded. Close the app and try
                again.
              </Text>
            </View>
          </View>
        </SafeAreaView>
      </LoginBackground>
    );
  }

  if (checking) {
    return (
      <LoginBackground>
        <SafeAreaView style={styles.container}>
          <View style={styles.centered}>
            <View testID="login-card" style={styles.card}>
              <View style={styles.spinner}>
                <AuthSpinner />
              </View>
            </View>
          </View>
        </SafeAreaView>
      </LoginBackground>
    );
  }

  return (
    <LoginBackground>
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboard}
        >
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
          >
            <View testID="login-card" style={styles.card}>
              <Image
                testID="login-logo"
                source={require('../../assets/images/logo.png')}
                style={styles.logo}
                accessibilityRole="image"
                accessibilityLabel="SafeSafar logo"
              />
              <Text style={styles.heading}>Welcome back</Text>

              <EmailField
                value={email}
                onChangeText={onEmailChange}
                invalid={loginFailed}
                onSubmitEditing={() => passwordRef.current?.focus()}
              />
              <PasswordField
                value={password}
                onChangeText={onPasswordChange}
                invalid={loginFailed}
                inputRef={passwordRef}
                onSubmitEditing={submit}
              />

              {loginFailed ? (
                <Text
                  testID="login-error"
                  accessibilityLiveRegion="polite"
                  style={styles.error}
                >
                  {ERROR_MESSAGE}
                </Text>
              ) : null}

              <Pressable
                testID="forgot-password"
                accessibilityRole="button"
                onPress={onForgotPassword}
                style={styles.forgot}
              >
                <Text style={styles.link}>Forgot password</Text>
              </Pressable>

              <Pressable
                testID="login-button"
                accessibilityRole="button"
                onPress={submit}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Log in</Text>
              </Pressable>

              <View style={styles.signupRow}>
                <Text style={styles.body}>New here? </Text>
                <Pressable
                  testID="create-account-link"
                  accessibilityRole="button"
                  onPress={onCreateAccount}
                >
                  <Text style={styles.link}>Create account</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LoginBackground>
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
  // One solid white card on the photo. Solid, not frosted glass: the
  // research flags glassmorphism as a generic AI look, and a solid card
  // keeps every field readable at a glance on a busy photo. All text
  // sits on this card, never on the photo, so contrast is the same
  // token pairs as the plain screen: text on surface, danger text on
  // surface, link on surface. The card is a card, so radius-large (8px)
  // and a 1px border, per DESIGN.md.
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
  },
  forgot: {
    alignSelf: 'flex-end',
    minHeight: 48,
    justifyContent: 'center',
    marginBottom: theme.spacing.space300,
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
    marginBottom: theme.spacing.space300,
  },
  buttonText: {
    ...theme.typography.buttonLabel,
    color: theme.colors.textInverse,
  },
  signupRow: {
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
