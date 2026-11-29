import type { SavedTrip } from '../types/trip';

// Sample trips, so the Home list design is visible before the user
// has saved a real trip. These are made-up examples, not the user's
// trips: the places and dates come from the sample itineraries in the
// travel dataset (Hunza to Skardu, Swat to Naran), and the safety
// levels show the two states the list must handle, Safe and Watch.
// They will be replaced by the user's own saved trips once trip
// setup stores them.
export const SAMPLE_TRIPS: SavedTrip[] = [
  {
    id: 'sample-hunza-skardu',
    places: 'Hunza to Skardu',
    dates: '12-18 Dec 2026',
    days: 7,
    safety: 'safe',
    photo: 'hunza',
  },
  {
    id: 'sample-swat-naran',
    places: 'Swat to Naran',
    dates: '19-24 Dec 2026',
    days: 6,
    safety: 'watch',
    photo: 'saif-ul-malook',
  },
];
