import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../src/theme';

// Placeholder only. Trip setup is the next screen; this route exists
// so a correct login has somewhere to go.
export default function HomePlaceholder() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your trips</Text>
      <Text style={styles.body}>Trip setup is next.</Text>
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
