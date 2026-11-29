import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { TABS } from '../navigation/tabs';
import { theme } from '../theme';

// The bottom tab bar: a white pill floating over the page on a soft
// shadow, with the active tab marked by a light brand pill behind
// its icon and label. Cold and simple on purpose.
//
// This replaces the dark bar with the travelling disc. That disc was
// the single heaviest black object in the app, and a tab bar is not
// where a travel planner should be loud: the page content is. A
// tinted pill and a colour change mark the active tab, and the filled
// icon name does the rest, so the state is never colour alone.
//
// The tab bar's props are derived from the Tabs component itself:
// Expo Router 58 vendors its own bottom-tabs types, so the type is
// taken from the tabBar prop instead of imported.
export type TabBarProps = Parameters<
  NonNullable<ComponentProps<typeof Tabs>['tabBar']>
>[0];

export default function TabBar({
  state,
  emitter,
  navigateToTab,
  insets,
}: TabBarProps) {
  const onPressTab = (index: number) => {
    const route = state.routes[index];
    if (route === undefined) {
      return;
    }
    const event = emitter.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });
    if (state.index !== index && !event.defaultPrevented) {
      navigateToTab(route.key);
    }
  };

  return (
    <>
      <View
        style={styles.scrim}
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no"
      />
      <View
        testID="tab-bar"
        style={[
          styles.container,
          { bottom: insets.bottom + theme.tabs.barMarginBottom },
        ]}
        pointerEvents="box-none"
      >
        <View testID="tab-bar-pill" style={styles.bar}>
          {state.routes.map((route, index) => {
            const tab = TABS.find((entry) => entry.name === route.name);
            if (tab === undefined) {
              return null;
            }
            const isFocused = state.index === index;
            return (
              <Pressable
                key={route.key}
                testID={`tab-${tab.name}`}
                accessibilityRole="button"
                accessibilityState={{ selected: isFocused }}
                accessibilityLabel={tab.title}
                onPress={() => onPressTab(index)}
                style={styles.tab}
              >
                <View
                  style={[
                    styles.pill,
                    isFocused ? styles.pillActive : null,
                  ]}
                >
                  <Ionicons
                    name={isFocused ? tab.icon : tab.iconOutline}
                    size={theme.tabs.iconSize}
                    color={
                      isFocused
                        ? theme.colors.brand
                        : theme.colors.textMuted
                    }
                  />
                  <Text
                    style={[
                      styles.label,
                      isFocused ? styles.labelActive : null,
                    ]}
                  >
                    {tab.title}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  scrim: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: theme.tabs.scrimHeight,
    backgroundColor: theme.colors.canvas,
    opacity: 0.94,
  },
  container: {
    position: 'absolute',
    left: theme.tabs.barMarginHorizontal,
    right: theme.tabs.barMarginHorizontal,
  },
  // White pill, soft shadow, no border: the bar should read as lifted
  // off the page rather than as a black slab sitting on top of it.
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: theme.tabs.barHeight,
    paddingHorizontal: theme.spacing.space100,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.full,
    shadowColor: theme.elevation.overlay.color,
    shadowOpacity: theme.elevation.overlay.opacity,
    shadowRadius: theme.elevation.overlay.radius,
    shadowOffset: { width: 0, height: 8 },
    elevation: theme.elevation.overlay.elevation,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  pill: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingHorizontal: theme.tabs.activePillPaddingH,
    paddingVertical: theme.tabs.activePillPaddingV,
    borderRadius: theme.tabs.activePillRadius,
  },
  pillActive: {
    backgroundColor: theme.colors.brandSoft,
  },
  label: {
    fontSize: theme.tabs.labelFontSize,
    fontWeight: '600',
    lineHeight: 14,
    color: theme.colors.textMuted,
  },
  labelActive: {
    color: theme.colors.brand,
  },
});
