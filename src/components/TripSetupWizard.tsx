import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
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
import PrimaryButton from './PrimaryButton';
import TripSetupLoading from './TripSetupLoading';
import WizardBand from './WizardBand';

// The trip setup wizard shell: one question per screen, the same
// layout every time. An ink band at the top carries the back arrow,
// the step number and the question, so every step opens with the
// same strong header instead of a plain white page. Under the band,
// the step's own control sits on paper. A Next button at the bottom
// (the brand-blue primary in the wizard, because this is the one
// screen with a single forward path) stays muted until the question
// is answered.
//
// All answers live in one object held here, so the plan screen can
// read city, dates, places, interests, budget, travellers and
// priority together. The button on the last step says "See my plan"
// instead of "Next", because it opens the loading screen rather than
// another question. Back on step 1 leaves the flow through onExit;
// back on a later step goes to the previous step, and back during
// loading returns to step 6. The answers already picked stay in the
// object, so going forward again shows them.
//
// The step content is a ScrollView, not a View: every step must
// still reach its Next button at 200% text scaling, which DESIGN.md
// requires. Screen margin is inside the scroll content, so the
// scrollbar sits at the screen edge like a platform scrollbar.
type TripSetupWizardProps = {
  onExit: () => void;
  onComplete: (answers: TripSetupAnswers) => void;
};

const STEP_QUESTIONS: readonly string[] = [
  'Where are you starting from?',
  'When are you going?',
  'Where do you want to go?',
  'What do you enjoy?',
  'Budget and group',
  'What matters most?',
];

export default function TripSetupWizard({
  onExit,
  onComplete,
}: TripSetupWizardProps) {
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
  // an answer and Next is enabled on it from the start.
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

  if (phase === 'loading') {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingHeader}>
          <Pressable
            testID="wizard-back-button"
            accessibilityRole="button"
            accessibilityLabel="Back"
            onPress={handleBack}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
          </Pressable>
        </View>
        <View style={styles.loadingBody}>
          <TripSetupLoading onDone={handleLoadingDone} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.bandWrap}>
        <WizardBand
          step={step}
          totalSteps={TOTAL_SETUP_STEPS}
          question={STEP_QUESTIONS[step - 1]}
          onBack={handleBack}
        />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator
      >
        <View style={styles.content}>
          {step === 1 ? (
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
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton
          testID="wizard-next-button"
          label={step === 6 ? 'See my plan' : 'Next'}
          disabled={!canProceed}
          onPress={handleNext}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.paper,
  },
  bandWrap: {
    paddingHorizontal: theme.spacing.space200,
    paddingTop: theme.spacing.space100,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing.space200,
    paddingTop: theme.spacing.space300,
    paddingBottom: theme.spacing.space300,
  },
  content: {
    flex: 1,
  },
  footer: {
    paddingHorizontal: theme.spacing.space200,
    paddingTop: theme.spacing.space150,
    paddingBottom: theme.spacing.space200,
    borderTopWidth: 1,
    borderTopColor: theme.colors.hairline,
    backgroundColor: theme.colors.paper,
  },
  loadingHeader: {
    paddingHorizontal: theme.spacing.space200,
  },
  loadingBody: {
    flex: 1,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
