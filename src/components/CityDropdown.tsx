import { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import { START_CITIES } from '../types/trip-setup';
import type { StartCity } from '../types/trip-setup';

// The start-city dropdown for setup step 1: a custom component,
// no new package. Tap the field to open the list of the 10 cities
// in the order the user gave; tap a city to select it and the list
// closes. The list shows five cities at a time and scrolls for
// the rest, so it fits a narrow phone. The field follows the
// TextField recipe: a visible label sits above it (in
// StartCityStep), the placeholder is a hint only, and the open
// field takes the 2px focus ring.
type CityDropdownProps = {
  value: StartCity | null;
  onSelect: (city: StartCity) => void;
};

export default function CityDropdown({ value, onSelect }: CityDropdownProps) {
  const [open, setOpen] = useState(false);

  const handleSelect = useCallback(
    (city: StartCity) => {
      onSelect(city);
      setOpen(false);
    },
    [onSelect],
  );

  const renderCity = useCallback(
    ({ item, index }: { item: StartCity; index: number }) => {
      const selected = item === value;
      const last = index === START_CITIES.length - 1;
      return (
        <Pressable
          testID={`city-option-${item.toLowerCase()}`}
          accessibilityRole="button"
          accessibilityLabel={item}
          accessibilityState={{ selected }}
          onPress={() => handleSelect(item)}
          style={[styles.option, last ? styles.optionLast : null]}
        >
          <Text style={selected ? styles.optionTextSelected : styles.optionText}>
            {item}
          </Text>
          {selected ? (
            <Ionicons
              name="checkmark"
              size={24}
              color={theme.colors.textSelected}
            />
          ) : null}
        </Pressable>
      );
    },
    [handleSelect, value],
  );

  return (
    <View>
      <Pressable
        testID="city-dropdown-field"
        accessibilityRole="button"
        accessibilityLabel="Start city"
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen((wasOpen) => !wasOpen)}
        style={[styles.field, open ? styles.fieldOpen : null]}
      >
        <Text
          testID="city-dropdown-value"
          style={value === null ? styles.placeholder : styles.fieldText}
        >
          {value ?? 'Choose your city'}
        </Text>
        <Ionicons
          name={open ? 'chevron-up' : 'chevron-down'}
          size={24}
          color={theme.colors.textSubtle}
        />
      </Pressable>
      {open ? (
        <View style={styles.listCard}>
          <FlatList
            testID="city-options"
            data={START_CITIES}
            keyExtractor={(city) => city}
            renderItem={renderCity}
            style={styles.list}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: theme.wizard.dropdownFieldHeight,
    paddingHorizontal: theme.spacing.space200,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.borderInput,
    borderRadius: theme.radius.medium,
  },
  fieldOpen: {
    borderWidth: 2,
    borderColor: theme.colors.borderFocused,
  },
  fieldText: {
    ...theme.typography.body,
    color: theme.colors.text,
  },
  placeholder: {
    ...theme.typography.body,
    color: theme.colors.textSubtlest,
  },
  listCard: {
    marginTop: theme.spacing.space100,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.large,
    overflow: 'hidden',
  },
  list: {
    maxHeight: theme.wizard.dropdownListMaxHeight,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: theme.wizard.dropdownOptionHeight,
    paddingHorizontal: theme.spacing.space200,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  // The last row needs no divider: the card's own border is
  // already there.
  optionLast: {
    borderBottomWidth: 0,
  },
  optionText: {
    ...theme.typography.body,
    color: theme.colors.text,
  },
  optionTextSelected: {
    ...theme.typography.body,
    fontWeight: '600',
    color: theme.colors.textSelected,
  },
});
