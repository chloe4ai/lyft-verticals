// Mock data + light "marketplace" helpers for the prototype.
// Numbers are illustrative but modeled to feel real (surge, wait, ETAs).

export const AIRPORTS = [
  { code: 'SFO', name: 'San Francisco Intl', terminals: ['T1', 'T2', 'T3', 'Intl'] },
  { code: 'OAK', name: 'Oakland Intl', terminals: ['T1', 'T2'] },
  { code: 'SJC', name: 'San José Mineta', terminals: ['T-A', 'T-B'] },
];

// Live marketplace conditions per airport (drives surge + wait UI).
export const AIRPORT_CONDITIONS = {
  SFO: { wait: 4, surge: 1.0, demand: 0.42, driversStaged: 86, pickupZone: 'Level 5, Domestic Garage — Zone 3' },
  OAK: { wait: 7, surge: 1.3, demand: 0.68, driversStaged: 24, pickupZone: 'Terminal 1 — Rideshare Island B' },
  SJC: { wait: 11, surge: 1.6, demand: 0.81, driversStaged: 12, pickupZone: 'Terminal B — Level 2 Skybridge' },
};

// Demo flights for the flight-aware pickup feature.
export const FLIGHTS = {
  UA328: { airline: 'United', from: 'EWR', status: 'On time', eta: '4:52 PM', gate: 'F12', terminal: 'Intl', delayMin: 0 },
  DL1492: { airline: 'Delta', from: 'ATL', status: 'Delayed', eta: '5:38 PM', gate: 'A6', terminal: 'T1', delayMin: 35 },
  AS512: { airline: 'Alaska', from: 'SEA', status: 'Landing soon', eta: '4:21 PM', gate: 'B22', terminal: 'T2', delayMin: 0 },
};

export const RIDE_TYPES = [
  { id: 'standard', name: 'Lyft', seats: 4, emoji: '🚗', base: 38, eta: 4, tag: null },
  { id: 'xl', name: 'XL', seats: 6, emoji: '🚙', base: 61, eta: 6, tag: null },
  { id: 'extra', name: 'Extra Comfort', seats: 4, emoji: '✨', base: 52, eta: 5, tag: 'Newer cars' },
  { id: 'black', name: 'Black', seats: 4, emoji: '🖤', base: 96, eta: 8, tag: 'Premium' },
];

// Scheduled rides seed (Schedule tab manages these in state).
export const SCHEDULED_SEED = [
  {
    id: 's1',
    title: 'SFO — Terminal 2',
    from: '500 Terry Francois Blvd',
    to: 'SFO · Terminal 2 Departures',
    date: 'Tomorrow',
    time: '5:15 AM',
    price: 44,
    rideType: 'Extra Comfort',
    recurring: null,
    locked: true,
  },
  {
    id: 's2',
    title: 'Morning commute',
    from: 'Home · Noe Valley',
    to: 'Salesforce Tower',
    date: 'Weekdays',
    time: '8:30 AM',
    price: 21,
    rideType: 'Lyft',
    recurring: ['M', 'T', 'W', 'Th', 'F'],
    locked: true,
  },
];

export const EVENTS = [
  {
    id: 'e1',
    title: 'Warriors vs. Lakers',
    venue: 'Chase Center',
    date: 'Tonight',
    time: '7:30 PM',
    ends: '~10:05 PM',
    emoji: '🏀',
    attendance: 18064,
    demand: 0.92,
    surge: 1.9,
    waitAfter: 22,
    pickupZone: 'Terrace Lot — 16th & Third',
    leaveBy: '9:48 PM',
    accent: ['#1D428A', '#FFC72C'],
  },
  {
    id: 'e2',
    title: 'Sabrina Carpenter',
    venue: 'Chase Center',
    date: 'Sat, Jun 28',
    time: '8:00 PM',
    ends: '~10:40 PM',
    emoji: '🎤',
    attendance: 18500,
    demand: 0.97,
    surge: 2.4,
    waitAfter: 31,
    pickupZone: 'Gate A Plaza — Warriors Way',
    leaveBy: '10:20 PM',
    accent: ['#7A1FA2', '#EA0B8C'],
  },
  {
    id: 'e3',
    title: 'Giants vs. Dodgers',
    venue: 'Oracle Park',
    date: 'Sun, Jun 29',
    time: '1:05 PM',
    ends: '~4:00 PM',
    emoji: '⚾',
    attendance: 38000,
    demand: 0.74,
    surge: 1.5,
    waitAfter: 14,
    pickupZone: 'Pier 48 — Terry Francois Lot',
    leaveBy: '3:42 PM',
    accent: ['#FD5A1E', '#27251F'],
  },
];

// Post-event egress demand curve (minutes after end -> intensity 0..1).
export const EGRESS_CURVE = [0.15, 0.55, 0.95, 1.0, 0.78, 0.5, 0.3, 0.18];

export const fmt$ = (n) => `$${n.toFixed(2)}`;

// Apply surge + a little jitter so prices feel computed, not hard-coded.
export function priceFor(base, surge = 1) {
  return Math.round(base * surge) - 0.01 + 0.0; // e.g. 38 -> $37.99
}
