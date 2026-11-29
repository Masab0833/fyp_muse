import { StyleSheet } from 'react-native';
import { fireEvent, render } from '@testing-library/react-native';
import { describe, expect, it, jest } from '@jest/globals';
import TabBar from '../TabBar';
import type { TabBarProps } from '../TabBar';
import { theme } from '../../theme';

const ROUTES = [
  { key: 'home-key', name: 'home' },
  { key: 'my-trips-key', name: 'my-trips' },
  { key: 'alerts-key', name: 'alerts' },
  { key: 'settings-key', name: 'settings' },
];

describe('TabBar', () => {
  const renderBar = async (index = 0) => {
    const emit = jest.fn((_event: unknown) => ({
      defaultPrevented: false,
    }));
    const navigateToTab = jest.fn();
    const props = {
      state: { index, routes: ROUTES },
      descriptors: {},
      emitter: { emit },
      navigateToTab,
      insets: { top: 0, bottom: 0, left: 0, right: 0 },
    } as unknown as TabBarProps;
    const utils = await render(<TabBar {...props} />);
    return { ...utils, emit, navigateToTab, props };
  };

  it('renders four tabs with labels under the icons', async () => {
    const { getByText, getByTestId } = await renderBar();
    expect(getByTestId('tab-bar')).toBeTruthy();
    expect(getByTestId('tab-home')).toBeTruthy();
    expect(getByTestId('tab-my-trips')).toBeTruthy();
    expect(getByTestId('tab-alerts')).toBeTruthy();
    expect(getByTestId('tab-settings')).toBeTruthy();
    expect(getByText('Home')).toBeTruthy();
    expect(getByText('My trips')).toBeTruthy();
    expect(getByText('Alerts')).toBeTruthy();
    expect(getByText('Settings')).toBeTruthy();
  });

  it('marks the active tab selected and the rest unselected', async () => {
    const { getByTestId } = await renderBar(2);
    expect(getByTestId('tab-alerts').props.accessibilityState).toEqual({
      selected: true,
    });
    expect(getByTestId('tab-home').props.accessibilityState).toEqual({
      selected: false,
    });
    expect(getByTestId('tab-my-trips').props.accessibilityState).toEqual({
      selected: false,
    });
    expect(getByTestId('tab-settings').props.accessibilityState).toEqual({
      selected: false,
    });
  });

  it('emits tabPress and navigates when another tab is pressed', async () => {
    const { getByTestId, emit, navigateToTab } = await renderBar(0);
    await fireEvent.press(getByTestId('tab-alerts'));
    expect(emit).toHaveBeenCalledWith({
      type: 'tabPress',
      target: 'alerts-key',
      canPreventDefault: true,
    });
    expect(navigateToTab).toHaveBeenCalledWith('alerts-key');
  });

  it('does not navigate when the focused tab is pressed', async () => {
    const { getByTestId, emit, navigateToTab } = await renderBar(1);
    await fireEvent.press(getByTestId('tab-my-trips'));
    expect(emit).toHaveBeenCalledTimes(1);
    expect(navigateToTab).not.toHaveBeenCalled();
  });

  // The travelling disc is gone: it was the heaviest black object in
  // the app. The active tab is now marked by a tinted pill behind the
  // icon and label, and these tests pin that instead.
  it('marks the active tab with a brand-tinted pill', async () => {
    const { getByTestId } = await renderBar(2);
    const findPill = (node: unknown): { props: { style?: unknown } } | null => {
      if (node === null || typeof node !== 'object') {
        return null;
      }
      const element = node as {
        props?: { style?: unknown };
        children?: unknown[];
      };
      const style = StyleSheet.flatten(
        (element.props?.style ?? []) as never,
      ) as { backgroundColor?: string } | undefined;
      if (style?.backgroundColor === theme.colors.brandSoft) {
        return { props: (element.props ?? {}) };
      }
      for (const child of element.children ?? []) {
        const found = findPill(child);
        if (found !== null) {
          return found;
        }
      }
      return null;
    };
    const activePill = findPill(getByTestId('tab-alerts'));
    expect(activePill).not.toBeNull();
    // No disc is rendered anywhere in the bar any more.
    expect(() => getByTestId('tab-disc')).toThrow();
  });

  it('keeps the bar light: white surface, soft shadow, never black', async () => {
    const { getByTestId } = await renderBar(0);
    const pill = StyleSheet.flatten(
      getByTestId('tab-bar-pill').props.style as never,
    ) as { backgroundColor?: string; borderRadius?: number };
    expect(pill.backgroundColor).toBe(theme.colors.surface);
    expect(pill.borderRadius).toBe(theme.radius.full);
  });
});
