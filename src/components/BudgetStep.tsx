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
      <View style={styles.totalBlock}>
        <Text style={styles.totalLabel}>Total budget</Text>
        <Text testID="budget-total" style={styles.total}>
          {`PKR ${formatPkr(budgetPkr)}`}
        </Text>
        {perDay !== null ? (
          <Text testID="budget-per-day" style={styles.perDay}>
            {`About PKR ${formatPkr(perDay)} per day`}
          </Text>
        ) : null}
      </View>
      <BudgetSlider value={budgetPkr} onValueChange={onBudgetChange} />
      <Text style={styles.label}>Travelers</Text>
      <TravelersCounter
        travelers={travelers}
        onTravelersChange={onTravelersChange}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  // The total sits on ink, with the per-day line inside the same
  // block: the number a user came to set is the largest thing on
  // the step, and the slider below it reads as its control.
  totalBlock: {
    backgroundColor: theme.colors.ink900,
    borderRadius: theme.radius.surface,
    padding: theme.spacing.space300,
    marginBottom: theme.spacing.space300,
  },
  totalLabel: {
    ...theme.typography.caption,
    fontWeight: '600',
    color: theme.colors.onInkSubtle,
    marginBottom: theme.spacing.space100,
  },
  total: {
    ...theme.typography.metricInk,
    color: theme.colors.onInk,
  },
  perDay: {
    ...theme.typography.bodySmall,
    color: theme.colors.onInkSubtle,
    marginTop: theme.spacing.space100,
  },
  // A visible label above the control, per the TextField recipe:
  // a control is never labelled by its placeholder alone.
  label: {
    ...theme.typography.caption,
    fontWeight: '600',
    color: theme.colors.textSubtle,
    marginTop: theme.spacing.space300,
    marginBottom: theme.spacing.space150,
  },
});
