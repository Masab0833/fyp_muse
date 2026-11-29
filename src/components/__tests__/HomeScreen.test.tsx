import { useEffect } from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import { AuthProvider, useAuth } from '../../store/AuthContext';
import HomeScreen from '../HomeScreen';

// In this testing-library version fireEvent is async: every call must
// be awaited, or the state update it triggers has not flushed yet
// when the next line asserts.
describe('HomeScreen', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  // Signs the given test account in, so the greeting can be checked.
  // The sign-in happens in an effect, after the first render.
  const SignIn = ({ userId }: { userId: string }) => {
    const { signIn } = useAuth();
    useEffect(() => {
      signIn(userId);
    }, [signIn, userId]);
    return null;
  };

  const renderScreen = async (
    props: {
      userId?: string;
      trips?: Parameters<typeof HomeScreen>[0]['trips'];
      onPlanTrip?: jest.Mock;
      onOpenSettings?: jest.Mock;
    } = {},
  ) => {
    const onPlanTrip = props.onPlanTrip ?? jest.fn();
    const onOpenSettings = props.onOpenSettings ?? jest.fn();
    const utils = await render(
      <AuthProvider>
        {props.userId !== undefined ? (
          <SignIn userId={props.userId} />
        ) : null}
        <HomeScreen
          trips={props.trips}
          onPlanTrip={onPlanTrip}
          onOpenSettings={onOpenSettings}
        />
      </AuthProvider>,
    );
    return { ...utils, onPlanTrip, onOpenSettings };
  };

  it('greets the signed-in user by first name', async () => {
    const { getByTestId } = await renderScreen({ userId: 'masab' });
    expect(getByTestId('greeting')).toHaveTextContent('Hi Muhammad');
  });

  it('greets a visitor with Hi there before login', async () => {
    const { getByTestId } = await renderScreen();
    expect(getByTestId('greeting')).toHaveTextContent('Hi there');
  });

  it('shows the Plan a trip button and the settings gear', async () => {
    const { getByTestId, onPlanTrip, onOpenSettings } = await renderScreen({
      userId: 'masab',
    });
    expect(getByTestId('plan-trip-button')).toBeTruthy();
    await fireEvent.press(getByTestId('plan-trip-button'));
    expect(onPlanTrip).toHaveBeenCalledTimes(1);
    expect(getByTestId('settings-button')).toBeTruthy();
    await fireEvent.press(getByTestId('settings-button'));
    expect(onOpenSettings).toHaveBeenCalledTimes(1);
  });

  it('lists the saved trips with places, dates and safety words', async () => {
    const { getByText, getByTestId } = await renderScreen({
      userId: 'masab',
    });
    expect(getByText('Hunza to Skardu')).toBeTruthy();
    expect(getByText('12-18 Dec 2026')).toBeTruthy();
    expect(getByText('Swat to Naran')).toBeTruthy();
    expect(getByText('19-24 Dec 2026')).toBeTruthy();
    expect(getByTestId('trip-card-sample-hunza-skardu')).toBeTruthy();
    expect(getByTestId('trip-card-sample-swat-naran')).toBeTruthy();
    // Safety is a dot plus a word, never colour alone.
    expect(getByTestId('trip-safety-sample-hunza-skardu')).toBeTruthy();
    expect(getByTestId('trip-safety-sample-swat-naran')).toBeTruthy();
    expect(getByText('Safe')).toBeTruthy();
    expect(getByText('Watch')).toBeTruthy();
  });

  it('shows the empty state when there are no trips', async () => {
    const { getByTestId, getByText, queryByTestId, onPlanTrip } =
      await renderScreen({ userId: 'masab', trips: [] });
    expect(getByTestId('empty-trips')).toBeTruthy();
    expect(getByText('No trips yet')).toBeTruthy();
    expect(getByText('Plan your first one.')).toBeTruthy();
    expect(queryByTestId('trip-card-sample-hunza-skardu')).toBeNull();
    await fireEvent.press(getByTestId('empty-plan-trip-button'));
    expect(onPlanTrip).toHaveBeenCalledTimes(1);
  });

  it('does not render the empty state when trips exist', async () => {
    const { queryByTestId } = await renderScreen({ userId: 'masab' });
    expect(queryByTestId('empty-trips')).toBeNull();
  });
});
