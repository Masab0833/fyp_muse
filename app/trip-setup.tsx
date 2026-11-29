import { router } from 'expo-router';
import TripSetupWizard from '../src/components/TripSetupWizard';
import { tripSetupAnswersToParam } from '../src/utils/trip-setup';
import type { TripSetupAnswers } from '../src/types/trip-setup';

// Thin route: the wizard lives in TripSetupWizard so it can be
// tested without the router. It sits outside the tab group on
// purpose: trip setup is a flow screen, not a tab, so it has no
// tab bar. Back on step 1 leaves the flow and returns to Home.
// When the wizard finishes, the answers travel to the plan
// route as one param (see src/utils/trip-setup.ts for why), and
// the plan placeholder reads them back.
export default function TripSetup() {
  return (
    <TripSetupWizard
      onExit={() => router.back()}
      onComplete={(answers: TripSetupAnswers) =>
        router.replace({
          pathname: '/plan',
          params: { answers: tripSetupAnswersToParam(answers) },
        })
      }
    />
  );
}
