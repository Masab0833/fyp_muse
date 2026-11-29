import { fireEvent, render } from '@testing-library/react-native';
import { describe, expect, it, jest } from '@jest/globals';
import { router } from 'expo-router';
import Alerts from '../../../app/(tabs)/alerts';
import MyTrips from '../../../app/(tabs)/my-trips';
import Settings from '../../../app/(tabs)/settings';

// The three tabs whose features are not built yet. They used to be
// one blank screen saying "This screen is next."; that copy is gone,
// so these tests pin the replacement: the tab names itself, says
// what it will hold in plain words, and offers the one action that
// already works. A tab that silently regresses to build-order copy
// should fail here.
jest.mock('expo-router', () => ({
  __esModule: true,
  router: { replace: jest.fn(), push: jest.fn(), back: jest.fn() },
}));

jest.mock('react-native-reanimated', () => ({
  __esModule: true,
  default: {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    View: require('react-native').View,
  },
  useSharedValue: (initial: number) => ({ value: initial }),
  useAnimatedStyle: (fn: () => object) => fn(),
  useReducedMotion: () => false,
  withTiming: (value: number) => value,
  withDelay: (_delay: number, animation: unknown) => animation,
}));

describe('unbuilt tab screens', () => {
  const cases = [
    {
      name: 'My trips',
      screen: <MyTrips />,
      heading: 'My trips',
      body: 'Every trip you plan will live here, with its dates and its safety status.',
      action: 'Plan a trip',
      route: '/trip-setup',
    },
    {
      name: 'Alerts',
      screen: <Alerts />,
      heading: 'Alerts',
      body: 'Road and weather warnings for the places in your trips will appear here.',
      action: 'Plan a trip',
      route: '/trip-setup',
    },
    {
      name: 'Settings',
      screen: <Settings />,
      heading: 'Settings',
      body: 'Your account, travel preferences and alert settings will be here.',
      action: 'Back to Home',
      route: '/home',
    },
  ];

  for (const screenCase of cases) {
    it(`${screenCase.name} names itself, explains, and offers a real action`, async () => {
      jest.mocked(router.push).mockClear();
      const { getByText } = await render(screenCase.screen);
      expect(getByText(screenCase.heading)).toBeTruthy();
      expect(getByText(screenCase.body)).toBeTruthy();
      expect(() => getByText('This screen is next.')).toThrow();
      await fireEvent.press(getByText(screenCase.action));
      expect(jest.mocked(router.push)).toHaveBeenCalledWith(screenCase.route);
    });
  }
});
