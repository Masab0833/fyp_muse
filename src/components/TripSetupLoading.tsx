import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';
import AuthSpinner from './AuthSpinner';

// The loading screen after "See my plan": about 2.5 seconds
// with rotating messages, then the plan. The messages are
// loading copy only: there are no advisories in the app yet,
// so nothing here claims a result. The timers are cleared when
// the screen unmounts, so going back during loading cannot
// navigate to the plan afterwards.
export const SETUP_LOADING_MESSAGES: readonly string[] = [
  "Checking today's advisories...",
  'Finding safe places...',
  'Working out costs...',
];

export const SETUP_LOADING_MESSAGE_MS = 833;
export const SETUP_LOADING_TOTAL_MS = 2500;

type TripSetupLoadingProps = {
  onDone: () => void;
};

export default function TripSetupLoading({ onDone }: TripSetupLoadingProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(
        () => setMessageIndex(1),
        SETUP_LOADING_MESSAGE_MS,
      ),
      setTimeout(
        () => setMessageIndex(2),
        SETUP_LOADING_MESSAGE_MS * 2,
      ),
      setTimeout(onDone, SETUP_LOADING_TOTAL_MS),
    ];
    return () => {
      timers.forEach(clearTimeout);
    };
  }, [onDone]);

  return (
    <View style={styles.container}>
      <AuthSpinner />
      <Text
        testID="loading-message"
        accessibilityLiveRegion="polite"
        style={styles.message}
      >
        {SETUP_LOADING_MESSAGES[messageIndex]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.space300,
  },
  message: {
    ...theme.typography.body,
    color: theme.colors.text,
    textAlign: 'center',
  },
});
