import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

// The row of circular shortcut buttons under the greeting, the same
// grammar the reference travel apps use: one solid accent circle
// first, quiet grey circles after it, each with its label underneath.
//
// The labels are real destinations in this app, not invented
// features: a new trip, the wizard's places step, the trips list and
// alerts. Anything not built yet is not offered here, because a
// shortcut to a blank screen is worse than no shortcut.
type QuickAction = {
  key: string;
  label: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  onPress: () => void;
  primary?: boolean;
};

type QuickActionsProps = {
  actions: readonly QuickAction[];
};

export default function QuickActions({ actions }: QuickActionsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {actions.map((action) => (
        <Pressable
          key={action.key}
          testID={`quick-action-${action.key}`}
          accessibilityRole="button"
          accessibilityLabel={action.label}
          onPress={action.onPress}
          style={({ pressed }) => [
            styles.item,
            pressed ? styles.itemPressed : null,
          ]}
        >
          <View
            style={[
              styles.circle,
              action.primary === true ? styles.circlePrimary : null,
            ]}
          >
            <Ionicons
              name={action.icon}
              size={22}
              color={
                action.primary === true
                  ? theme.colors.textInverse
                  : theme.colors.text
              }
            />
          </View>
          <Text
            style={[
              styles.label,
              action.primary === true ? styles.labelPrimary : null,
            ]}
          >
            {action.label}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: theme.home.quickActionGap,
    paddingRight: theme.home.screenMargin,
  },
  item: {
    alignItems: 'center',
    gap: theme.spacing.space100,
    width: theme.home.quickActionSize + 8,
  },
  itemPressed: {
    transform: [{ scale: theme.motion.pressScale }],
  },
  // Quiet circles at rest, one solid brand circle for the main
  // action. Solid, not tinted: a pale tint on a circle reads as
  // disabled, which is the mistake the previous pass made.
  circle: {
    width: theme.home.quickActionSize,
    height: theme.home.quickActionSize,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.muted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circlePrimary: {
    backgroundColor: theme.colors.brand,
    shadowColor: theme.elevation.brand.color,
    shadowOpacity: theme.elevation.brand.opacity,
    shadowRadius: theme.elevation.brand.radius,
    shadowOffset: { width: 0, height: theme.elevation.brand.offsetY },
    elevation: theme.elevation.brand.elevation,
  },
  label: {
    fontSize: 12,
    fontWeight: '500',
    lineHeight: 16,
    color: theme.colors.textSubtle,
    textAlign: 'center',
  },
  labelPrimary: {
    fontWeight: '600',
    color: theme.colors.text,
  },
});
