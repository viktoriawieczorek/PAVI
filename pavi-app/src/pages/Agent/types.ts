export type DayEventType = 'meeting' | 'deep' | 'admin' | 'recover' | 'goal';

export interface DayEvent {
  id: string;
  title: string;
  type: DayEventType;
  synced: boolean;
  start: number;
  dur: number;
  moved?: boolean;
  isNew?: boolean;
}

export type WeekEventType = 'ical' | 'goal' | 'rec' | 'peak';

export interface WeekEvent {
  day: number;
  h: number;
  m: number;
  dur: number;
  type: WeekEventType;
  name: string;
  sub: string;
}

export type MonthEventType = 'ical' | 'goal' | 'rec';

export interface MonthEvent {
  type: MonthEventType;
  name: string;
}

export type GoalCategory = 'career' | 'health' | 'personal';
export type GoalPriority = 'high' | 'mid' | 'low';

export interface Goal {
  t: string;
  cat: GoalCategory;
  prio: GoalPriority;
}

export interface HealthCheckin {
  sleep: number;
  energy: number;
  stress: number;
}

export interface AgentSettings {
  proactive: boolean;
  reactive: boolean;
  neverMoveIcal: boolean;
  burnoutProtection: boolean;
  cloudProcessing: boolean;
  weeklyReport: boolean;
}

export interface NudgeAction {
  label: 'accept' | 'adjust' | 'reject';
}

export interface Nudge {
  id: number;
  title: string;
  body: string;
  time: string;
  onAccept?: () => void;
  fading?: boolean;
}
