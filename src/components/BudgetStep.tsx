import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../theme';
import { formatPkr, perDayPkr } from '../utils/budget';
import BudgetSlider from './BudgetSlider';
import TravelersCounter from './TravelersCounter';

// Setup step 5: "Budget and group". A slider for the total
// budget in PKR and a +/- counter for travellers. The per-day
// line under the slider divides the total by the trip days from
// step 2 and updates live as the slider moves; it is hidden
// when the dates are missing, because the length cannot be
// worked out then. Both fields have defaults from the start
// (PKR 60,000 and 1 traveller), so this step always has an
// answer and Next is enabled on it from the start.
type BudgetStepProps = {
  budgetPkr: number;
  travelers: number;
  startDate: string | null;
  endDate: string | null;
  onBudgetChange: (budgetPkr: number) => void;
  onTravelersChange: (travelers: number) => void;
};

export default function BudgetStep({
  budgetPkr,
  travelers,
  startDate,
  endDate,
  onBudgetChange,
  onTravelersChange,
}: BudgetStepProps) {
  const perDay = perDayPkr(budgetPkr, startDate, endDate);

  return (
    <View>
      <Text testID="step-heading" style={styles.heading}>
        Budget and group
      </Text>
      <Text style={styles.label}>Total budget</Text>
      <Text testID="budget-total" style={styles.total}>
        {`PKR ${formatPkr(budgetPkr)}`}
      </Text>
      <BudgetSlider value={budgetPkr} onValueChange={onBudgetChange} />
      {perDay !== null ? (
        <Text testID="budget-per-day" style={styles.perDay}>
          {`About PKR ${formatPkr(perDay)} per day`}
        </Text>
      ) : null}
      <Text style={styles.label}>Travelers</Text>
      <TravelersCounter
        travelers={travelers}
        onTravelersChange={onTravelersChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    ...theme.typography.screenTitle,
    color: theme.colors.text,
    marginBottom: theme.spacing.space400,
  },
  label: {
    ...theme.typography.caption,
    color: theme.colors.textSubtle,
    marginBottom: theme.spacing.space150,
  },
  total: {
    ...theme.typography.metric,
    color: theme.colors.text,
    marginBottom: theme.spacing.space100,
  },
  perDay: {
    ...theme.typography.secondary,
    color: theme.colors.text,
    marginTop: theme.spacing.space150,
    marginBottom: theme.spacing.space400,
  },
});
