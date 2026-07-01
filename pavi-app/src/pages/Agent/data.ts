import type { DayEvent, Goal, MonthEvent, WeekEvent } from './types';

export const START_HOUR = 6;
export const END_HOUR = 22;
export const PX_PER_HOUR = 45;

export const initialDayEvents: DayEvent[] = [
  { id: 'e1', title: 'Team Standup', type: 'meeting', synced: true, start: 8, dur: 0.5 },
  { id: 'e2', title: 'Fokus: Pitch', type: 'deep', synced: false, start: 9, dur: 2.5 },
  { id: 'e3', title: 'Investor Call', type: 'meeting', synced: true, start: 11.5, dur: 1 },
  { id: 'e4', title: 'Fokus: Produkt', type: 'deep', synced: false, start: 13, dur: 2 },
  { id: 'e5', title: 'Admin & Mails', type: 'admin', synced: false, start: 15, dur: 1 },
  { id: 'e6', title: 'Kunden-Workshop', type: 'meeting', synced: true, start: 16, dur: 2 },
];

export const initialGoals: Goal[] = [
  { t: 'Seed-Runde abschließen', cat: 'career', prio: 'high' },
  { t: '3× pro Woche Sport', cat: 'health', prio: 'high' },
  { t: 'Wochenenden arbeitsfrei halten', cat: 'personal', prio: 'mid' },
  { t: 'Spanisch lernen (30 min/Tag)', cat: 'personal', prio: 'low' },
];

export const W_HOURS = [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
export const W_HOUR_H = 52;
export const W_DAYNAMES = ['Mo', 'Di', 'Mi', 'Do', 'Fr'];

export const WEEK_EVENTS: WeekEvent[] = [
  { day: 0, h: 8, m: 0, dur: 120, type: 'peak', name: 'Peak-Energie', sub: '8:00 – 10:00' },
  { day: 0, h: 8, m: 0, dur: 120, type: 'goal', name: 'MVP: Auth Flow', sub: '8:00 – 10:00' },
  { day: 0, h: 11, m: 0, dur: 45, type: 'ical', name: 'Team Standup', sub: '11:00 – 11:45' },
  { day: 0, h: 13, m: 0, dur: 60, type: 'rec', name: 'Mittagspause + Spaziergang', sub: '13:00 – 14:00' },
  { day: 0, h: 15, m: 0, dur: 90, type: 'ical', name: 'Investor Call', sub: '15:00 – 16:30' },
  { day: 1, h: 8, m: 0, dur: 90, type: 'goal', name: 'Seed Raise Prep', sub: '8:00 – 9:30' },
  { day: 1, h: 10, m: 0, dur: 120, type: 'ical', name: 'Mentoring Session', sub: '10:00 – 12:00' },
  { day: 1, h: 13, m: 0, dur: 60, type: 'rec', name: 'Mittagspause', sub: '13:00 – 14:00' },
  { day: 1, h: 14, m: 30, dur: 60, type: 'goal', name: '500-User-Plan', sub: '14:30 – 15:30' },
  { day: 2, h: 9, m: 0, dur: 120, type: 'peak', name: 'Peak-Energie', sub: '9:00 – 11:00' },
  { day: 2, h: 9, m: 0, dur: 120, type: 'goal', name: 'Prototyp bauen', sub: '9:00 – 11:00' },
  { day: 2, h: 11, m: 0, dur: 60, type: 'ical', name: 'Investor Prep', sub: '11:00 – 12:00' },
  { day: 2, h: 13, m: 0, dur: 60, type: 'rec', name: 'Recovery-Spaziergang', sub: '13:00 – 14:00' },
  { day: 2, h: 14, m: 30, dur: 90, type: 'goal', name: 'Pitch Deck', sub: '14:30 – 16:00' },
  { day: 2, h: 17, m: 0, dur: 30, type: 'ical', name: 'Async Standup', sub: '17:00 – 17:30' },
  { day: 3, h: 8, m: 0, dur: 120, type: 'peak', name: 'Peak-Energie', sub: '8:00 – 10:00' },
  { day: 3, h: 8, m: 0, dur: 120, type: 'goal', name: 'MVP: P-Score API', sub: '8:00 – 10:00' },
  { day: 3, h: 11, m: 0, dur: 45, type: 'ical', name: 'Weekly Review', sub: '11:00 – 11:45' },
  { day: 3, h: 13, m: 0, dur: 90, type: 'rec', name: 'Mittagsruhe', sub: '13:00 – 14:30' },
  { day: 3, h: 15, m: 30, dur: 60, type: 'ical', name: 'Co-Founder Call', sub: '15:30 – 16:30' },
  { day: 4, h: 7, m: 0, dur: 60, type: 'rec', name: 'Morning Routine', sub: '7:00 – 8:00' },
  { day: 4, h: 9, m: 0, dur: 120, type: 'goal', name: 'Team Interviews', sub: '9:00 – 11:00' },
  { day: 4, h: 12, m: 0, dur: 60, type: 'ical', name: 'Advisor Meeting', sub: '12:00 – 13:00' },
  { day: 4, h: 13, m: 30, dur: 60, type: 'rec', name: 'Mittagspause', sub: '13:30 – 14:30' },
  { day: 4, h: 15, m: 30, dur: 60, type: 'goal', name: 'Weekly Retro', sub: '15:30 – 16:30' },
];

export const MONTHS = [
  'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
  'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember',
];
export const MONTHS_SHORT = [
  'Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez',
];

export const MONTH_EVENTS: Record<number, MonthEvent[]> = {
  1: [{ type: 'ical', name: 'Investor Prep' }, { type: 'goal', name: 'Prototyp' }, { type: 'rec', name: 'Spaziergang' }],
  2: [{ type: 'goal', name: 'MVP: P-Score' }, { type: 'ical', name: 'Co-Founder' }],
  3: [{ type: 'ical', name: 'Advisor Mtg' }, { type: 'goal', name: 'Team Retro' }],
  6: [{ type: 'goal', name: 'Deep-Work-Tag' }, { type: 'rec', name: 'Yoga' }],
  7: [{ type: 'ical', name: 'Team Standup' }, { type: 'goal', name: 'Seed Prep' }, { type: 'ical', name: 'Investor Call' }],
  8: [{ type: 'goal', name: '500-User-Plan' }, { type: 'rec', name: 'Lauf' }],
  9: [{ type: 'ical', name: 'Board Call' }, { type: 'goal', name: 'Pitch Deck' }],
  10: [{ type: 'rec', name: 'Recovery-Tag' }],
  13: [{ type: 'ical', name: 'Mentoring' }, { type: 'goal', name: 'MVP Launch Prep' }],
  14: [{ type: 'goal', name: 'Fokus: Produkt' }, { type: 'ical', name: '1:1' }],
  15: [{ type: 'ical', name: 'Demo Day' }, { type: 'goal', name: 'Deck final' }, { type: 'rec', name: 'Pause' }],
  16: [{ type: 'goal', name: 'Interviews' }],
  17: [{ type: 'rec', name: 'Wochenend-Reset' }],
  20: [{ type: 'ical', name: 'Investor Call' }, { type: 'goal', name: 'MVP: Auth' }],
  21: [{ type: 'goal', name: 'Sport' }, { type: 'ical', name: 'Standup' }],
  22: [{ type: 'ical', name: 'Workshop' }, { type: 'rec', name: 'Spaziergang' }],
  23: [{ type: 'goal', name: 'Roadmap Q3' }],
  24: [{ type: 'rec', name: 'Recovery' }],
  27: [{ type: 'goal', name: 'Sprint Planung' }, { type: 'ical', name: 'Retro' }],
  28: [{ type: 'ical', name: 'Advisor' }, { type: 'goal', name: 'Fundraise' }],
  29: [{ type: 'goal', name: 'Deep Work' }, { type: 'rec', name: 'Yoga' }],
  30: [{ type: 'ical', name: 'Monatsabschluss' }, { type: 'rec', name: 'Reset' }],
};
