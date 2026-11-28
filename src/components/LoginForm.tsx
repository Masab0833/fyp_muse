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
import { getMockUsers } from '../data/mock-users';
import { theme } from '../theme';
import type { MockUser } from '../types/user';
import { checkLogin } from '../utils/auth';
import AuthSpinner from './AuthSpinner';
import EmailField from './EmailField';
import PasswordField from './PasswordField';

// The login screen: logo, heading, email and password, one button, two
// links. Copy follows DESIGN.md: sentence case, plain words, errors are
// reason plus fix. No em dashes, no quotes.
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
  // The bundled accounts load synchronously on first render: the file
  // is local, so there is no waiting state, and a corrupt file still
  // lands on the designed error view below instead of a crash.
  const [accounts] = useState<
    { ok: true; users: MockUser[] } | { ok: false }
  >(() => {
    try {
      return { ok: true, users: getMockUsers() };
    } catch {
      return { ok: false };
    }
  });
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
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <Text style={styles.heading}>Welcome back</Text>
          <Text style={styles.body}>
            The login list could not be loaded. Close the app and try again.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  if (checking) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <AuthSpinner />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboard}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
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
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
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
