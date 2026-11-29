import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';
import { theme } from '../theme';

// The leading icon inside a field: a dark circle with a white icon,
// the reference card's field pattern. The circle is the text token,
// never a semantic colour, so it carries no alert meaning. The icon
// is decorative: the field itself carries the accessible name.
type FieldIconProps = {
  name: keyof typeof Ionicons.glyphMap;
  testID: string;
};

export default function FieldIcon({ name, testID }: FieldIconProps) {
  return (
    <View
      testID={testID}
      style={styles.circle}
      importantForAccessibility="no"
      accessibilityElementsHidden
    >
      <Ionicons
        name={name}
        size={theme.auth.fieldIconGlyph}
        color={theme.colors.textInverse}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: theme.auth.fieldIconSize,
    height: theme.auth.fieldIconSize,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.text,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
