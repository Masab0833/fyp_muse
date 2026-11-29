import { useCallback } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import { DESTINATIONS } from '../data/destinations';
import type { Destination } from '../data/destinations';
import type { DestinationId } from '../types/trip-setup';
import { suggestDestinationIds } from '../utils/destinations';
import DestinationCard from './DestinationCard';

// Setup step 3: "Where do you want to go?" "Suggest for me" at
// the top, then the 9 destination cards in a 2-column grid. A tap
// toggles a place; several can be picked. "Suggest for me" picks
// the 3 cheapest places (the rule lives in
// src/utils/destinations.ts) and the user can then tap cards to
// change the selection. The heading and the button scroll with the
// grid as the list header, so a short phone never clips the last
// row: the grid is a FlatList, not a ScrollView.
type PlacesStepProps = {
  places: DestinationId[];
  onPlacesChange: (places: DestinationId[]) => void;
};

export default function PlacesStep({
  places,
  onPlacesChange,
}: PlacesStepProps) {
  const togglePlace = useCallback(
    (id: DestinationId) => {
      onPlacesChange(
        places.includes(id)
          ? places.filter((place) => place !== id)
          : [...places, id],
      );
    },
    [places, onPlacesChange],
  );

  const handleSuggest = useCallback(() => {
    onPlacesChange(suggestDestinationIds());
  }, [onPlacesChange]);

  const renderItem = useCallback(
    ({ item }: { item: Destination }) => (
      <DestinationCard
        destination={item}
        selected={places.includes(item.id)}
        onToggle={togglePlace}
      />
    ),
    [places, togglePlace],
  );

  return (
    <FlatList
      data={DESTINATIONS}
      keyExtractor={(destination) => destination.id}
      numColumns={2}
      // The rows only re-render when data or extraData changes:
      // the list data never changes, so the picked places are
      // passed here, or a tapped card would keep its old
      // selected look while the wizard state moved on.
      extraData={places}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.list}
      ListHeaderComponent={
        <View>
          <Text testID="step-heading" style={styles.heading}>
            Where do you want to go?
          </Text>
          <Pressable
            testID="suggest-for-me"
            accessibilityRole="button"
            accessibilityLabel="Suggest for me"
            onPress={handleSuggest}
            style={({ pressed }) => [
              styles.suggestButton,
              pressed ? styles.suggestButtonPressed : null,
            ]}
          >
            <Ionicons
              name="sparkles-outline"
              size={20}
              color={theme.colors.brand}
            />
            <Text style={styles.suggestButtonText}>Suggest for me</Text>
          </Pressable>
          <Text style={styles.suggestNote}>
            Picks the 3 cheapest places for now.
          </Text>
        </View>
      }
      renderItem={renderItem}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingBottom: theme.spacing.space200,
  },
  row: {
    gap: theme.spacing.space150,
    marginBottom: theme.spacing.space150,
  },
  heading: {
    ...theme.typography.screenTitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.space300,
  },
  suggestButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.space100,
    minHeight: 48,
    borderWidth: 1,
    borderColor: theme.colors.brand,
    borderRadius: theme.radius.medium,
    backgroundColor: theme.colors.surface,
  },
  suggestButtonPressed: {
    opacity: 0.92,
  },
  suggestButtonText: {
    ...theme.typography.buttonLabel,
    color: theme.colors.brand,
  },
  suggestNote: {
    ...theme.typography.caption,
    color: theme.colors.textSubtle,
    marginTop: theme.spacing.space100,
    marginBottom: theme.spacing.space300,
  },
});
