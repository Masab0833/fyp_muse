import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../src/theme';

// Placeholder only. The signup screen is the next task; this route
// exists so the login screen has somewhere to send new users.
export default function SignupPlaceholder() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Create account</Text>
      <Text style={styles.body}>The signup screen is next.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.space200,
  },
  heading: {
    ...theme.typography.screenTitle,
    color: theme.colors.text,
  },
  body: {
    ...theme.typography.body,
    color: theme.colors.textSubtle,
  },
});
