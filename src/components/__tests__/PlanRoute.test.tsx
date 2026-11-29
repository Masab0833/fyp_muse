import { fireEvent, render } from '@testing-library/react-native';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import { router, useLocalSearchParams } from 'expo-router';
import { tripSetupAnswersToParam } from '../../utils/trip-setup';
import type { TripSetupAnswers } from '../../types/trip-setup';
import PlanRoute from '../../../app/plan';

// The router is mocked with fresh jest functions created inside
// the factory: the factory cannot reference variables from this
// file, so the mocked router is read back through the import
// above and asserted on with jest.mocked.
jest.mock('expo-router', () => ({
  __esModule: true,
  router: { replace: jest.fn(), push: jest.fn(), back: jest.fn() },
  useLocalSearchParams: jest.fn(),
}));

const ANSWERS: TripSetupAnswers = {
  city: 'Islamabad',
  startDate: '2026-12-12',
  endDate: '2026-12-16',
  places: ['hunza', 'skardu'],
  interests: ['nature', 'food'],
  budgetPkr: 60000,
  travelers: 2,
  priority: 'cheap',
};

describe('plan placeholder', () => {
  beforeEach(() => {
    jest.mocked(router.replace).mockClear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('shows the trip summary built from the wizard answers', async () => {
    jest
      .mocked(useLocalSearchParams)
      .mockReturnValue({ answers: tripSetupAnswersToParam(ANSWERS) });
    const { getByTestId, getByText } = await render(<PlanRoute />);
    // The hero names the trip by its places and says where you
    // start; the length moves to the cost strip as its own metric.
    expect(getByTestId('plan-heading')).toHaveTextContent('Hunza and Skardu');
    expect(getByTestId('plan-summary-city')).toHaveTextContent(
      'From Islamabad',
    );
    expect(getByText('5')).toBeTruthy();
    expect(getByTestId('plan-summary-dates')).toHaveTextContent(
      '12 Dec 2026 – 16 Dec 2026',
    );
    expect(getByTestId('plan-summary-places')).toHaveTextContent(
      'Hunza, Skardu',
    );
    expect(getByTestId('plan-summary-interests')).toHaveTextContent(
      'Nature, Food',
    );
    // The total and the per-day figure are one block, each with
    // its own line, so neither truncates on a narrow phone.
    expect(getByTestId('plan-summary-budget')).toHaveTextContent(
      'PKR 60,000',
    );
    expect(getByText('About PKR 12,000 per day')).toBeTruthy();
    expect(getByTestId('plan-summary-travelers')).toHaveTextContent(
      '2 travelers',
    );
    expect(getByTestId('plan-summary-priority')).toHaveTextContent(
      'Keep it cheap',
    );
  });

  it('says "1 traveler" for a solo trip', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({
      answers: tripSetupAnswersToParam({ ...ANSWERS, travelers: 1 }),
    });
    const { getByTestId } = await render(<PlanRoute />);
    expect(getByTestId('plan-summary-travelers')).toHaveTextContent(
      '1 traveler',
    );
  });

  it('Back to Home goes to Home', async () => {
    jest
      .mocked(useLocalSearchParams)
      .mockReturnValue({ answers: tripSetupAnswersToParam(ANSWERS) });
    const { getByTestId } = await render(<PlanRoute />);
    await fireEvent.press(getByTestId('plan-home-button'));
    expect(jest.mocked(router.replace)).toHaveBeenCalledWith('/home');
  });

  it('a missing param shows the empty state', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({});
    const { getByTestId, getByText } = await render(<PlanRoute />);
    expect(getByText('No trip planned yet')).toBeTruthy();
    await fireEvent.press(getByTestId('plan-empty-plan-button'));
    expect(jest.mocked(router.replace)).toHaveBeenCalledWith('/trip-setup');
  });

  it('a corrupt param shows the empty state', async () => {
    jest.mocked(useLocalSearchParams).mockReturnValue({
      answers: '{not json',
    });
    const { getByText } = await render(<PlanRoute />);
    expect(getByText('No trip planned yet')).toBeTruthy();
  });
});
