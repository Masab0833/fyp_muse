import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import {
  EMPTY_TRIP_SETUP_ANSWERS,
  TOTAL_SETUP_STEPS,
} from '../types/trip-setup';
import type { TripSetupAnswers } from '../types/trip-setup';
import StartCityStep from './StartCityStep';
import TripDatesStep from './TripDatesStep';
import PlacesStep from './PlacesStep';
import InterestsStep from './InterestsStep';
import BudgetStep from './BudgetStep';
import RepairPriorityStep from './RepairPriorityStep';
import TripSetupLoading from './TripSetupLoading';

// The trip setup wizard shell: one question per screen, the same
// layout every time. A back arrow and "Step X of 6" at the top,
// a progress bar under it, the question in the middle, and a Next
// button at the bottom that stays grey until the question is
// answered. All answers live in one object held here, so the plan
// screen can read city, dates, places, interests, budget,
// travellers and priority together. All six steps are built.
// The button on the last step says "See my plan" instead of
// "Next", because it opens the loading screen rather than
// another question. After the loading screen the wizard hands
// the answers to onComplete, and the route takes the user to
// the plan. Back on step 1 leaves the flow through onExit; back
// on a later step goes to the previous step, and back during
// loading returns to step 6. The answers already picked stay in
// the object, so going forward again shows them.
type TripSetupWizardProps = {
  onExit: () => void;
  onComplete: (answers: TripSetupAnswers) => void;
};

export default function TripSetupWizard({ onExit, onComplete }: TripSetupWizardProps) {
  const [step, setStep] = useState(1);
  const [phase, setPhase] = useState<'questions' | 'loading'>('questions');
  const [answers, setAnswers] = useState<TripSetupAnswers>(
    EMPTY_TRIP_SETUP_ANSWERS,
  );

  // Step 1 is answered once a city is picked, step 2 once both
  // dates are picked, step 3 once at least one place is picked,
  // step 4 once at least one interest is picked, step 6 once a
  // priority card is picked. Step 5 is different: the budget
  // starts at PKR 60,000 and travellers at 1, so it always has
  // an answer and Next is enabled on it from the start. If the
  // user wants grey-until-moved on step 5 instead, this is the
  // line to change.
  const canProceed =
    step === 1
      ? answers.city !== null
      : step === 2
        ? answers.startDate !== null && answers.endDate !== null
        : step === 3
          ? answers.places.length > 0
          : step === 4
            ? answers.interests.length > 0
            : step === 5
              ? true
              : answers.priority !== null;

  const handleNext = () => {
    if (step === 1 && canProceed) {
      setStep(2);
    } else if (step === 2 && canProceed) {
      setStep(3);
    } else if (step === 3 && canProceed) {
      setStep(4);
    } else if (step === 4 && canProceed) {
      setStep(5);
    } else if (step === 5 && canProceed) {
      setStep(6);
    } else if (step === 6 && canProceed) {
      setPhase('loading');
    }
  };

  const handleBack = () => {
    if (phase === 'loading') {
      setPhase('questions');
    } else if (step === 1) {
      onExit();
    } else {
      setStep(step - 1);
    }
  };

  // The loading screen calls this when its messages finish. It
  // is stable across renders, so the loading timers are set once.
  const handleLoadingDone = useCallback(() => {
    onComplete(answers);
  }, [answers, onComplete]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable
          testID="wizard-back-button"
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={handleBack}
          style={styles.backButton}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color={theme.colors.text}
          />
        </Pressable>
        <Text testID="wizard-step-label" style={styles.stepLabel}>
          Step {step} of {TOTAL_SETUP_STEPS}
        </Text>
      </View>

      <View testID="wizard-progress-track" style={styles.progressTrack}>
        <View
          testID="wizard-progress-fill"
          style={[styles.progressFill, { flex: step }]}
        />
        <View style={{ flex: TOTAL_SETUP_STEPS - step }} />
      </View>

      <View style={styles.content}>
        {phase === 'loading' ? (
          <TripSetupLoading onDone={handleLoadingDone} />
        ) : step === 1 ? (
          <StartCityStep
            city={answers.city}
            onCityChange={(city) =>
              setAnswers((current) => ({ ...current, city }))
            }
          />
        ) : step === 2 ? (
          <TripDatesStep
            startDate={answers.startDate}
            endDate={answers.endDate}
            onDatesChange={(startDate, endDate) =>
              setAnswers((current) => ({ ...current, startDate, endDate }))
            }
          />
        ) : step === 3 ? (
          <PlacesStep
            places={answers.places}
            onPlacesChange={(places) =>
              setAnswers((current) => ({ ...current, places }))
            }
          />
        ) : step === 4 ? (
          <InterestsStep
            interests={answers.interests}
            onInterestsChange={(interests) =>
              setAnswers((current) => ({ ...current, interests }))
            }
          />
        ) : step === 5 ? (
          <BudgetStep
            budgetPkr={answers.budgetPkr}
            travelers={answers.travelers}
            startDate={answers.startDate}
            endDate={answers.endDate}
            onBudgetChange={(budgetPkr) =>
              setAnswers((current) => ({ ...current, budgetPkr }))
            }
            onTravelersChange={(travelers) =>
              setAnswers((current) => ({ ...current, travelers }))
            }
          />
        ) : (
          <RepairPriorityStep
            priority={answers.priority}
            onPriorityChange={(priority) =>
              setAnswers((current) => ({ ...current, priority }))
            }
          />
        )}
      </View>

      {phase === 'questions' ? (
        <Pressable
          testID="wizard-next-button"
          accessibilityRole="button"
          accessibilityLabel={step === 6 ? 'See my plan' : 'Next'}
          disabled={!canProceed}
          accessibilityState={{ disabled: !canProceed }}
          onPress={handleNext}
          style={canProceed ? styles.nextButton : styles.nextButtonDisabled}
        >
          <Text style={styles.nextButtonText}>
            {step === 6 ? 'See my plan' : 'Next'}
          </Text>
        </Pressable>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.space200,
    paddingBottom: theme.spacing.space200,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.space100,
  },
  backButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepLabel: {
    ...theme.typography.secondary,
    color: theme.colors.textSubtle,
  },
  progressTrack: {
    flexDirection: 'row',
    height: theme.wizard.progressTrackHeight,
    marginTop: theme.spacing.space100,
    backgroundColor: theme.colors.border,
    borderRadius: theme.radius.full,
    overflow: 'hidden',
  },
  progressFill: {
    backgroundColor: theme.colors.brand,
    borderRadius: theme.radius.full,
  },
  content: {
    flex: 1,
    paddingTop: theme.spacing.space300,
  },
  nextButton: {
    minHeight: theme.wizard.nextButtonHeight,
    backgroundColor: theme.colors.backgroundBrandBold,
    borderRadius: theme.radius.medium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonDisabled: {
    minHeight: theme.wizard.nextButtonHeight,
    backgroundColor: theme.wizard.nextDisabledBackground,
    borderRadius: theme.radius.medium,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonText: {
    ...theme.typography.buttonLabel,
    color: theme.colors.textInverse,
  },
});
