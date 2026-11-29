// The hotel for each stop on the plan screen, one per location,
// bundled from hotels.csv (2026-11-27). The planner rules spec
// section 8 picks the mid-band hotel with the highest confidence
// rating; where several share the highest confidence, the lowest
// low price wins, so the choice is stable and documented.
//
// Neelum has no medium-confidence mid-band hotel in the dataset:
// all four are low confidence, so the lowest low price among
// them is used and the low confidence is kept on the record,
// not hidden. A stop detail screen can say the price is
// indicative when the confidence is low.
import type { DestinationId } from '../types/trip-setup';

export type PlanHotel = {
  locationId: DestinationId;
  name: string;
  priceLowPkr: number;
  priceHighPkr: number;
  season: string;
  confidence: 'high' | 'medium' | 'low';
};

export const PLAN_HOTELS: readonly PlanHotel[] = [
  {
    locationId: 'hunza',
    name: "Eagle's Nest Hotel",
    priceLowPkr: 10000,
    priceHighPkr: 20000,
    season: 'off-peak',
    confidence: 'medium',
  },
  {
    locationId: 'skardu',
    name: 'Concordia Motel Baltistan',
    priceLowPkr: 10000,
    priceHighPkr: 15000,
    season: 'peak',
    confidence: 'medium',
  },
  {
    locationId: 'gilgit',
    name: 'Grand Continental Hotel',
    priceLowPkr: 4000,
    priceHighPkr: 6000,
    season: 'peak',
    confidence: 'medium',
  },
  {
    locationId: 'naran',
    name: 'Pine Park Hotel',
    priceLowPkr: 8000,
    priceHighPkr: 18000,
    season: 'peak',
    confidence: 'medium',
  },
  {
    locationId: 'swat',
    name: 'Greens Hotel Kalam',
    priceLowPkr: 8500,
    priceHighPkr: 10500,
    season: 'peak',
    confidence: 'medium',
  },
  {
    locationId: 'murree',
    name: 'Hotel One Bhurban',
    priceLowPkr: 22093,
    priceHighPkr: 40596,
    season: 'peak',
    confidence: 'medium',
  },
  {
    locationId: 'chitral',
    name: 'Chitral Inn',
    priceLowPkr: 8000,
    priceHighPkr: 14500,
    season: 'peak',
    confidence: 'medium',
  },
  {
    locationId: 'dir',
    name: 'Green Valley Hotel',
    priceLowPkr: 4000,
    priceHighPkr: 7000,
    season: 'peak',
    confidence: 'medium',
  },
  {
    locationId: 'neelum',
    name: 'Mir Continental Keran',
    priceLowPkr: 6000,
    priceHighPkr: 6000,
    season: 'peak',
    confidence: 'low',
  },
];

export function findPlanHotel(
  locationId: DestinationId,
): PlanHotel | undefined {
  return PLAN_HOTELS.find((hotel) => hotel.locationId === locationId);
}
