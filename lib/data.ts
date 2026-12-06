// Static club data. No database yet: seasons, times, groups and payment methods live here.

export type TileIcon = 'cloud' | 'flower' | 'sun' | 'star' | 'dolphin' | 'shark';
export type ShiftId = 'am' | 'pm' | 'eve';

export type Period = { id: string; label: string; weeks: number; dates: string; start: string };
export type Season = {
  id: string;
  name: string;
  dates: string;
  weeks: number;
  open: boolean;
  opens?: string;
  icon: TileIcon;
  periods: Period[];
};
export type Shift = {
  id: ShiftId;
  label: string;
  days: string;
  freq: string;
  start: string;
  /** Day of week of the first class (0 = Sunday). */
  dow: number;
  byday: string[];
  perWeek: number;
};
export type Group = {
  id: string;
  name: string;
  ages: string;
  about: string;
  mins: number;
  perClass: number;
  spots: Record<ShiftId, number>;
  icon: TileIcon;
};
export type PayMethod = { id: string; label: string; sub: string; icon: 'phone' | 'card' };

export const SEASONS: Season[] = [
  {
    id: 'winter', name: 'Winter term', dates: '3 Jan → 25 Mar 2027', weeks: 12, open: true, icon: 'cloud',
    periods: [
      { id: 'full', label: 'Full term', weeks: 12, dates: '3 Jan → 25 Mar 2027', start: '2027-01-03' },
      { id: 'h1', label: 'First half', weeks: 6, dates: '3 Jan → 11 Feb 2027', start: '2027-01-03' },
      { id: 'h2', label: 'Second half', weeks: 6, dates: '14 Feb → 25 Mar 2027', start: '2027-02-14' }
    ]
  },
  {
    id: 'spring', name: 'Spring term', dates: '4 Apr → 24 Jun 2027', weeks: 12, open: true, icon: 'flower',
    periods: [
      { id: 'full', label: 'Full term', weeks: 12, dates: '4 Apr → 24 Jun 2027', start: '2027-04-04' },
      { id: 'h1', label: 'First half', weeks: 6, dates: '4 Apr → 13 May 2027', start: '2027-04-04' },
      { id: 'h2', label: 'Second half', weeks: 6, dates: '16 May → 24 Jun 2027', start: '2027-05-16' }
    ]
  },
  {
    id: 'summer', name: 'Summer camp', dates: '4 Jul → 26 Aug 2027', weeks: 8, open: false,
    opens: 'Booking opens on 1 May', icon: 'sun', periods: []
  }
];

export const SHIFTS: Shift[] = [
  { id: 'am', label: 'Weekend morning', days: 'Saturdays', freq: 'Once a week', start: '09:00', dow: 6, byday: ['SA'], perWeek: 1 },
  { id: 'pm', label: 'After school', days: 'Sundays & Tuesdays', freq: 'Twice a week', start: '16:00', dow: 0, byday: ['SU', 'TU'], perWeek: 2 },
  { id: 'eve', label: 'Evening', days: 'Mondays & Wednesdays', freq: 'Twice a week', start: '18:00', dow: 1, byday: ['MO', 'WE'], perWeek: 2 }
];

export const GROUPS: Group[] = [
  { id: 'starfish', name: 'Starfish', ages: 'Ages 3–5', about: 'Water confidence, with a parent poolside.', mins: 30, perClass: 2.5, spots: { am: 4, pm: 6, eve: 2 }, icon: 'star' },
  { id: 'dolphins', name: 'Dolphins', ages: 'Ages 6–8', about: 'Learn to float, kick and swim 10 metres.', mins: 45, perClass: 3, spots: { am: 3, pm: 5, eve: 1 }, icon: 'dolphin' },
  { id: 'sharks', name: 'Sharks', ages: 'Ages 9–12', about: 'Strokes, stamina and deep-water skills.', mins: 60, perClass: 3.75, spots: { am: 2, pm: 0, eve: 4 }, icon: 'shark' }
];

export const PAY_METHODS: PayMethod[] = [
  { id: 'phone', label: 'Apple Pay or Google Pay', sub: 'One tap with your phone', icon: 'phone' },
  { id: 'knet', label: 'KNET', sub: 'Kuwaiti debit card', icon: 'card' },
  { id: 'card', label: 'Credit card', sub: 'Visa or Mastercard', icon: 'card' }
];

export const TILE_BG: Record<TileIcon, string> = {
  cloud: '#DDF0EF', flower: '#FFE4D8', sun: '#FFF1CC', star: '#FFE4D8', dolphin: '#DDF0EF', shark: '#E3E9F5'
};

export const byId = <T extends { id: string }>(list: T[], id: string | null | undefined): T | undefined =>
  list.find((x) => x.id === id);
