import { useEffect } from 'react';
import { View as MockView } from 'react-native';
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
import { todayLine } from '../../utils/date';
import HomeScreen from '../HomeScreen';

// Reanimated is a native animation library: under Jest it is
// replaced with a plain stand-in, as in TabBar.test.tsx. The
// stand-in runs the style function once with the shared value as a
// plain object; the real fade is judged on a phone, not here.
jest.mock('react-native-reanimated', () => {
  return {
    __esModule: true,
    default: {
      View: MockView,
    },
    useSharedValue: (initial: number) => ({ value: initial }),
    useAnimatedStyle: (fn: () => object) => fn(),
    useReducedMotion: () => false,
    withTiming: (value: number) => value,
    // The staggered row entrance delays its timing. The stand-in
    // applies the delay immediately, so every row renders visible
    // and the assertions below still test content, not timing.
    withDelay: (_delay: number, animation: unknown) => animation,
  };
});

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
    } = {},
  ) => {
    const onPlanTrip = props.onPlanTrip ?? jest.fn();
    const utils = await render(
      <AuthProvider>
        {props.userId !== undefined ? (
          <SignIn userId={props.userId} />
        ) : null}
        <HomeScreen trips={props.trips} onPlanTrip={onPlanTrip} />
      </AuthProvider>,
    );
    return { ...utils, onPlanTrip };
  };

  it('greets the signed-in user by first name', async () => {
    const { getByTestId } = await renderScreen({ userId: 'masab' });
    expect(getByTestId('greeting')).toHaveTextContent('Hi Muhammad');
  });

  it('greets a visitor with Hi there before login', async () => {
    const { getByTestId } = await renderScreen();
    expect(getByTestId('greeting')).toHaveTextContent('Hi there');
  });

  it('shows the date line', async () => {
    const { getByTestId } = await renderScreen({ userId: 'masab' });
    expect(getByTestId('today-date')).toHaveTextContent(
      todayLine(new Date()),
    );
  });

  // The user asked for Home to stop repeating the navigation: My
  // trips, Alerts and Settings live in the tab bar, so the shortcut
  // circles and the header's account and settings icons were the
  // same destinations a second time. This test is what stops them
  // creeping back in.
  it('does not repeat the destinations that live in the tab bar', async () => {
    const { queryByTestId } = await renderScreen({ userId: 'masab' });
    expect(queryByTestId('settings-button')).toBeNull();
    expect(queryByTestId('avatar', { includeHiddenElements: true })).toBeNull();
    expect(queryByTestId('quick-action-plan')).toBeNull();
    expect(queryByTestId('quick-action-places')).toBeNull();
    expect(queryByTestId('quick-action-trips')).toBeNull();
    expect(queryByTestId('quick-action-alerts')).toBeNull();
  });

  it('shows a photo for the hero trip and for the remaining cards', async () => {
    const { getByTestId } = await renderScreen({ userId: 'masab' });
    // The photos are decorative and hidden from assistive tech,
    // so these queries opt into hidden elements too.
    expect(
      getByTestId('trip-photo-sample-hunza-skardu', {
        includeHiddenElements: true,
      }),
    ).toBeTruthy();
    expect(
      getByTestId('trip-photo-sample-swat-naran', {
        includeHiddenElements: true,
      }),
    ).toBeTruthy();
  });

  it('features the next trip in the hero and lists the rest as cards', async () => {
    const { getByText, getByTestId, queryByTestId } = await renderScreen({
      userId: 'masab',
    });
    // The first trip is the hero, so its photo and safety lozenge
    // carry the hero testIDs, and it is not repeated as a card.
    expect(getByTestId('trip-safety-sample-hunza-skardu')).toBeTruthy();
    expect(queryByTestId('trip-card-sample-hunza-skardu')).toBeNull();
    expect(getByText('Hunza to Skardu')).toBeTruthy();
    expect(getByText('12-18 Dec 2026 · 7 days')).toBeTruthy();
    // Every other trip is a card, with its photo and lozenge.
    expect(getByTestId('trip-card-sample-swat-naran')).toBeTruthy();
    expect(getByTestId('trip-safety-sample-swat-naran')).toBeTruthy();
    expect(getByText('Swat to Naran')).toBeTruthy();
    expect(getByText('19-24 Dec 2026')).toBeTruthy();
    // Safety is an icon plus a word, never colour alone.
    expect(getByText('Safe')).toBeTruthy();
    expect(getByText('Watch')).toBeTruthy();
  });

  // The plan action was the one control the user asked to keep, and
  // it must be reachable whether or not there are trips: as the quiet
  // link beside "Next trip" when there are, and as the empty state's
  // button when there are not.
  it('offers Plan a new trip beside the next trip heading', async () => {
    const { getByText, onPlanTrip } = await renderScreen({
      userId: 'masab',
    });
    const link = getByText('Plan a new trip');
    await fireEvent.press(link);
    expect(onPlanTrip).toHaveBeenCalledTimes(1);
  });

  it('places the plan action above the next trip card', async () => {
    const { getByTestId, toJSON } = await renderScreen({ userId: 'masab' });
    const nextTripCard = getByTestId('next-trip-card');
    // Walk the rendered tree in order and confirm the plan link comes
    // before the card: the action should be seen before the content
    // it acts on, not hunted for underneath it.
    const order: string[] = [];
    const visit = (node: unknown): void => {
      if (node === null || typeof node !== 'object') {
        return;
      }
      const element = node as {
        props?: { testID?: string; accessibilityLabel?: string };
        children?: unknown[];
      };
      const { testID, accessibilityLabel } = element.props ?? {};
      if (testID !== undefined) {
        order.push(testID);
      } else if (accessibilityLabel !== undefined) {
        order.push(accessibilityLabel);
      }
      for (const child of element.children ?? []) {
        visit(child);
      }
    };
    visit(toJSON());
    expect(order.indexOf('Plan a new trip')).toBeGreaterThanOrEqual(0);
    expect(order.indexOf('Plan a new trip')).toBeLessThan(
      order.indexOf(nextTripCard.props.testID),
    );
  });

  it('shows the empty state when there are no trips', async () => {
    const { getByTestId, getByText, queryByTestId, onPlanTrip } =
      await renderScreen({ userId: 'masab', trips: [] });
    expect(getByTestId('empty-trips')).toBeTruthy();
    expect(getByText('No trips yet')).toBeTruthy();
    expect(
      getByText(
        'Plan your first one and SafeSafar will check the roads before you go.',
      ),
    ).toBeTruthy();
    expect(queryByTestId('trip-card-sample-hunza-skardu')).toBeNull();
    // With no next trip there is no section heading to link from, so
    // the empty state carries the plan action itself.
    await fireEvent.press(getByTestId('empty-plan-trip-button'));
    expect(onPlanTrip).toHaveBeenCalledTimes(1);
  });

  it('does not render the empty state when trips exist', async () => {
    const { queryByTestId } = await renderScreen({ userId: 'masab' });
    expect(queryByTestId('empty-trips')).toBeNull();
  });
});
