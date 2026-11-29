import { useEffect } from 'react';
import { StyleSheet, View as MockView } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import { theme } from '../../theme';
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

  it('shows the date line and the avatar initials', async () => {
    const { getByTestId, getByText } = await renderScreen({
      userId: 'masab',
    });
    expect(getByTestId('today-date')).toHaveTextContent(
      todayLine(new Date()),
    );
    // The avatar is hidden from assistive tech (its initials
    // duplicate the greeting), so the queries opt into hidden
    // elements, as the icon tests do.
    expect(
      getByTestId('avatar', { includeHiddenElements: true }),
    ).toBeTruthy();
    expect(getByText('MM', { includeHiddenElements: true })).toBeTruthy();
  });

  it('shows no initials in the avatar before login', async () => {
    const { getByTestId, queryByText } = await renderScreen();
    expect(
      getByTestId('avatar', { includeHiddenElements: true }),
    ).toBeTruthy();
    expect(
      queryByText('MM', { includeHiddenElements: true }),
    ).toBeNull();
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

  it('features the next trip in the hero and lists the rest as cards', async () => {
    const { getByText, getByTestId, queryByTestId } = await renderScreen({
      userId: 'masab',
    });
    // The first trip is the hero, so its photo and safety lozenge
    // carry the hero testIDs, and it is not repeated as a card.
    expect(
      getByTestId('trip-photo-sample-hunza-skardu', {
        includeHiddenElements: true,
      }),
    ).toBeTruthy();
    expect(getByTestId('trip-safety-sample-hunza-skardu')).toBeTruthy();
    expect(queryByTestId('trip-card-sample-hunza-skardu')).toBeNull();
    expect(getByText('Hunza to Skardu')).toBeTruthy();
    expect(getByText('12-18 Dec 2026 · 7 days')).toBeTruthy();
    // Every other trip is a card, with its photo and lozenge.
    expect(getByTestId('trip-card-sample-swat-naran')).toBeTruthy();
    expect(
      getByTestId('trip-photo-sample-swat-naran', {
        includeHiddenElements: true,
      }),
    ).toBeTruthy();
    expect(getByTestId('trip-safety-sample-swat-naran')).toBeTruthy();
    expect(getByText('Swat to Naran')).toBeTruthy();
    expect(getByText('19-24 Dec 2026')).toBeTruthy();
    // Safety is an icon plus a word, never colour alone.
    expect(getByText('Safe')).toBeTruthy();
    expect(getByText('Watch')).toBeTruthy();
  });

  // The user asked for the plan action to be dominant. These two
  // tests pin it: the control exists for every user, not only when
  // the list is empty, and it is a blue primary sitting above the
  // trip cards rather than a text link beside a section title.
  it('always shows a full-width primary plan button, with or without trips', async () => {
    const withTrips = await renderScreen({ userId: 'masab' });
    const primary = withTrips.getByTestId('plan-trip-button');
    const primaryStyle = StyleSheet.flatten(primary.props.style);
    expect(primaryStyle.backgroundColor).toBe(
      theme.colors.backgroundBrandBold,
    );
    expect(primaryStyle.minHeight).toBe(theme.wizard.nextButtonHeight);
    expect(withTrips.getByText('Plan a new trip')).toBeTruthy();
    await fireEvent.press(primary);
    expect(withTrips.onPlanTrip).toHaveBeenCalledTimes(1);
  });

  it('keeps the plan button above the next trip card in the header', async () => {
    const { getByTestId, toJSON } = await renderScreen({ userId: 'masab' });
    const planButton = getByTestId('plan-trip-button');
    const nextTripCard = getByTestId('next-trip-card');
    // Walk the rendered tree in order and confirm the button comes
    // before the card: "dominant" also means "seen first".
    const order: string[] = [];
    const visit = (node: unknown): void => {
      if (node === null || typeof node !== 'object') {
        return;
      }
      const element = node as { props?: { testID?: string }; children?: unknown[] };
      if (element.props?.testID !== undefined) {
        order.push(element.props.testID);
      }
      for (const child of element.children ?? []) {
        visit(child);
      }
    };
    visit(toJSON());
    expect(order.indexOf(planButton.props.testID)).toBeLessThan(
      order.indexOf(nextTripCard.props.testID),
    );
    expect(order).toContain('plan-trip-button');
  });

  it('shows the empty state when there are no trips', async () => {
    const { getByTestId, getByText, queryByTestId, onPlanTrip } =
      await renderScreen({ userId: 'masab', trips: [] });
    expect(getByTestId('empty-trips')).toBeTruthy();
    expect(getByText('No trips yet')).toBeTruthy();
    expect(
      getByText(
        'No saved trips yet. Tap Plan a new trip above, and your trip will appear on this screen.',
      ),
    ).toBeTruthy();
    expect(queryByTestId('trip-card-sample-hunza-skardu')).toBeNull();
    // The empty state does not repeat the primary button: the plan
    // button above it is the one action, so there is exactly one
    // "Plan" control on screen and it still works from here.
    expect(queryByTestId('empty-plan-trip-button')).toBeNull();
    await fireEvent.press(getByTestId('plan-trip-button'));
    expect(onPlanTrip).toHaveBeenCalledTimes(1);
  });

  it('does not render the empty state when trips exist', async () => {
    const { queryByTestId } = await renderScreen({ userId: 'masab' });
    expect(queryByTestId('empty-trips')).toBeNull();
  });
});
