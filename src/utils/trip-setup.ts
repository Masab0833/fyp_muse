// Helpers for the trip setup wizard's last step and the plan
// screen. The priority and interest labels live here, not in the
// step components, because the plan placeholder needs the same
// words and there must be one source for them.

// The priority labels are the exact words on the step 6 cards,
// from the user's flow plan.
import { START_CITIES } from '../types/trip-setup';
import type {
  DestinationId,
  InterestTag,
  RepairPriority,
  StartCity,
  TripSetupAnswers,
} from '../types/trip-setup';

export function repairPriorityLabel(priority: RepairPriority): string {
  switch (priority) {
    case 'cheap':
      return 'Keep it cheap';
    case 'interests':
      return 'Keep my interests';
    case 'close':
      return 'Keep my plan close to the original';
  }
}

export function interestLabel(tag: InterestTag): string {
  switch (tag) {
    case 'nature':
      return 'Nature';
    case 'adventure':
      return 'Adventure';
    case 'culture':
      return 'Culture';
    case 'relaxation':
      return 'Relaxation';
    case 'food':
      return 'Food';
    case 'trekking':
      return 'Trekking';
  }
}

// The completed answers travel from the wizard to the plan
// route as one router param, as JSON. They are transient user
// input collected in this flow, not a data-layer object, so
// there is no id to pass and look up instead. The plan route
// parses the param back with the guard below, and shows a
// designed empty state when the param is missing or corrupt
// instead of crashing.
export function tripSetupAnswersToParam(
  answers: TripSetupAnswers,
): string {
  return JSON.stringify(answers);
}

const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// The same value lists as the types in trip-setup.ts, written
// out so the param guard can check incoming values instead of
// trusting them.
const VALID_PLACES: readonly string[] = [
  'hunza',
  'skardu',
  'gilgit',
  'naran',
  'swat',
  'murree',
  'chitral',
  'dir',
  'neelum',
];

const VALID_INTERESTS: readonly string[] = [
  'nature',
  'adventure',
  'culture',
  'relaxation',
  'food',
  'trekking',
];

const VALID_PRIORITIES: readonly string[] = ['cheap', 'interests', 'close'];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isIsoDate(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    ISO_DATE_PATTERN.test(value) &&
    !Number.isNaN(Date.parse(value))
  );
}

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === 'string')
  );
}

export function parseTripSetupAnswers(
  value: string | string[] | undefined,
): TripSetupAnswers | null {
  if (typeof value !== 'string') {
    return null;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(value) as unknown;
  } catch {
    return null;
  }
  if (!isRecord(parsed)) {
    return null;
  }
  const { city, startDate, endDate, places, interests, budgetPkr, travelers, priority } = parsed;
  if (
    !(city === null || (typeof city === 'string' && (START_CITIES as readonly string[]).includes(city))) ||
    !(startDate === null || isIsoDate(startDate)) ||
    !(endDate === null || isIsoDate(endDate)) ||
    !(
      isStringArray(places) &&
      places.every((place) => VALID_PLACES.includes(place))
    ) ||
    !(
      isStringArray(interests) &&
      interests.every((interest) => VALID_INTERESTS.includes(interest))
    ) ||
    typeof budgetPkr !== 'number' ||
    !Number.isFinite(budgetPkr) ||
    budgetPkr < 0 ||
    typeof travelers !== 'number' ||
    !Number.isInteger(travelers) ||
    travelers < 1 ||
    travelers > 10 ||
    !(priority === null || (typeof priority === 'string' && VALID_PRIORITIES.includes(priority)))
  ) {
    return null;
  }
  return {
    city: city as StartCity | null,
    startDate: startDate as string | null,
    endDate: endDate as string | null,
    places: places as DestinationId[],
    interests: interests as InterestTag[],
    budgetPkr,
    travelers,
    priority: priority as RepairPriority | null,
  };
}
