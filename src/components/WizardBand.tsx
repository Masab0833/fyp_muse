import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { theme } from '../theme';

// The ink header band for one wizard step: the back arrow, "Step 1
// of 6", the question, and one six-segment progress track under it.
// The band is the one dark surface in the flow, so every step opens
// the same way and the wizard matches Home's dark hero instead of
// dropping to a plain white page.
//
// Progress is six segments, not one bar: a segment is either
// answered or not, so the display can never show a fractional step,
// and the last segment filling is read as "done" at a glance. The
// segments animate their fill with a short staggered scale, which is
// transform only.
//
// The progress fill is a flex share, not a fixed width, so it
// adapts to any bar width without measuring. That is also why this
// stays a View rather than SVG: no layout maths, no measurement
// pass, and the accessible value is announced as text too.
type WizardBandProps = {
  step: number;
  totalSteps: number;
  question: string;
  onBack: () => void;
};

export default function WizardBand({
  step,
  totalSteps,
  question,
  onBack,
}: WizardBandProps) {
  const reduceMotion = useReducedMotion();
  return (
    <View testID="wizard-band" style={styles.band}>
      <View style={styles.topRow}>
        <Pressable
          testID="wizard-back-button"
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={onBack}
          style={({ pressed }) => [
            styles.backButton,
            pressed ? styles.backButtonPressed : null,
          ]}
        >
          <Ionicons name="arrow-back" size={22} color={theme.colors.onInk} />
        </Pressable>
        <Text testID="wizard-step-label" style={styles.stepLabel}>
          Step {step} of {totalSteps}
        </Text>
      </View>

      <Text testID="step-heading" style={styles.question}>
        {question}
      </Text>

      <View
        testID="wizard-progress-track"
        style={styles.track}
        accessibilityRole="progressbar"
        accessibilityLabel="Setup progress"
        accessibilityValue={{
          min: 1,
          max: totalSteps,
          now: step,
          text: `Step ${step} of ${totalSteps}`,
        }}
      >
        {Array.from({ length: totalSteps }, (_unused, index) => (
          <ProgressSegment
            key={index}
            index={index}
            filled={index < step}
            reduceMotion={reduceMotion}
          />
        ))}
      </View>
    </View>
  );
}

// One segment of the step track. Its own component so each segment
// can hold its own animation value; a list of shared values inside
// the band would need index lookups in every worklet.
function ProgressSegment({
  index,
  filled,
  reduceMotion,
}: {
  index: number;
  filled: boolean;
  reduceMotion: boolean;
}) {
  const fill = useSharedValue(filled ? 1 : 0);

  useEffect(() => {
    fill.value = withDelay(
      index * theme.motion.stagger,
      withTiming(filled ? 1 : 0, {
        duration: reduceMotion ? 0 : theme.motion.duration.medium,
      }),
    );
  }, [filled, index, fill, reduceMotion]);

  const fillStyle = useAnimatedStyle(() => ({
    // Scale, not width: the layout never changes, only the painted
    // stretch, which is the one kind of animation DESIGN.md allows.
    transform: [{ scaleX: fill.value }],
    opacity: fill.value === 0 ? 0 : 1,
  }));

  return (
    <View style={styles.segmentTrack}>
      <Animated.View style={[styles.segmentFill, fillStyle]} />
    </View>
  );
}

const styles = StyleSheet.create({
  band: {
    backgroundColor: theme.colors.ink900,
    borderRadius: theme.wizard.bandRadius,
    padding: theme.wizard.bandPadding,
    minHeight: theme.wizard.bandMinHeight,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.ink700,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButtonPressed: {
    transform: [{ scale: theme.motion.pressScale }],
  },
  stepLabel: {
    fontSize: theme.typography.caption.fontSize,
    fontWeight: '600',
    lineHeight: theme.typography.caption.lineHeight,
    color: theme.colors.onInkSubtle,
  },
  question: {
    ...theme.typography.question,
    color: theme.colors.onInk,
    marginTop: theme.spacing.space300,
    marginBottom: theme.spacing.space300,
  },
  track: {
    flexDirection: 'row',
    gap: theme.spacing.space050,
  },
  segmentTrack: {
    flex: 1,
    height: theme.wizard.progressTrackHeight,
    backgroundColor: theme.colors.onInkHairline,
    borderRadius: theme.radius.full,
    overflow: 'hidden',
  },
  segmentFill: {
    height: '100%',
    width: '100%',
    backgroundColor: theme.colors.brand,
    borderRadius: theme.radius.full,
    transformOrigin: 'left',
  },
});
