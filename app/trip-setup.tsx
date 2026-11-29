import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../src/theme';

// Blank trip setup placeholder, reached from the Home "Plan a trip"
// button. It sits outside the tab group on purpose: trip setup is
// a flow screen, not a tab, so it has no tab bar. The six setup
// steps from Flow 1 come next.
export default function TripSetup() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Plan a trip</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.space200,
  },
  heading: {
    ...theme.typography.screenTitle,
    color: theme.colors.text,
  },
});
