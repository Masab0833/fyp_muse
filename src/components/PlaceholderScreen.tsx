import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../theme';

// A blank tab screen, used until its real screen is built. One
// heading and one plain line: the tab bar below is the same shared
// component on every tab, so the skeleton is fixed on every page.
type PlaceholderScreenProps = {
  heading: string;
};

export default function PlaceholderScreen({ heading }: PlaceholderScreenProps) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.heading}>{heading}</Text>
        <Text style={styles.body}>This screen is next.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  content: {
    flex: 1,
    padding: theme.spacing.space200,
    paddingBottom: theme.tabs.contentBottomPadding,
  },
  heading: {
    ...theme.typography.screenTitle,
    color: theme.colors.text,
  },
  body: {
    ...theme.typography.body,
    color: theme.colors.textSubtle,
    marginTop: theme.spacing.space100,
  },
});
