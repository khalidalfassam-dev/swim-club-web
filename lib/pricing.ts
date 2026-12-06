import { GROUPS, SEASONS, SHIFTS, byId, type Group, type Period, type Shift, type ShiftId } from './data';

/** One saved child: the three choices made for them. */
export type ChildPlan = { period: string; shift: ShiftId; group: string };

/** A child plan with everything looked up and priced. */
export type ChildDetail = {
  index: number;
  num: number;
  label: string;
  group: Group;
  shift: Shift;
  period: Period;
  end: string;
  price: number;
  first: Date;
  firstText: string;
};

/** Family discount: 2 children 10% off, 3 or more 15% off. */
export const discountRate = (count: number) => (count >= 3 ? 0.15 : count === 2 ? 0.1 : 0);

export function fmt(n: number) {
  const r = Math.round(n * 1000) / 1000;
  return 'KD ' + (Number.isInteger(r) ? String(r) : r.toFixed(3));
}

export function addMinutes(t: string, m: number) {
  const [h, mm] = t.split(':').map(Number);
  const x = h * 60 + mm + m;
  return String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0');
}

export function firstClassDate(iso: string, dow: number) {
  const d = new Date(iso + 'T00:00:00Z');
  while (d.getUTCDay() !== dow) d.setUTCDate(d.getUTCDate() + 1);
  return d;
}

const DW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmtDay = (d: Date) => `${DW[d.getUTCDay()]} ${d.getUTCDate()} ${MN[d.getUTCMonth()]}`;

export const childrenText = (n: number) => n + (n === 1 ? ' child' : ' children');

export const coursePrice = (group: Group, shift: Shift, weeks: number) => group.perClass * shift.perWeek * weeks;

/** Cheapest half-term booking, shown on the season cards as "from …". */
export function lowestPrice() {
  let min = Infinity;
  GROUPS.forEach((g) => SHIFTS.forEach((s) => { min = Math.min(min, coursePrice(g, s, 6)); }));
  return min;
}

export function describeChildren(seasonId: string | null, children: ChildPlan[]): ChildDetail[] {
  const season = byId(SEASONS, seasonId) ?? SEASONS[0];
  return children.flatMap((c, index) => {
    const period = byId(season.periods, c.period) ?? season.periods[0];
    const shift = byId(SHIFTS, c.shift);
    const group = byId(GROUPS, c.group);
    if (!period || !shift || !group) return [];
    const first = firstClassDate(period.start, shift.dow);
    return [{
      index, num: index + 1, label: 'Child ' + (index + 1), group, shift, period,
      end: addMinutes(shift.start, group.mins),
      price: coursePrice(group, shift, period.weeks),
      first, firstText: fmtDay(first) + ', ' + shift.start
    }];
  });
}

export function totals(kids: ChildDetail[]) {
  const sub = kids.reduce((a, k) => a + k.price, 0);
  const rate = discountRate(kids.length);
  const save = sub * rate;
  return { sub, rate, save, total: sub - save };
}
