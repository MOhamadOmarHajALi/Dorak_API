import type { EventStatus } from '../generated/prisma/client.js';

export const STATUS_LABEL: Record<EventStatus, string> = {
  new: 'بانتظار التواصل',
  contacted: 'تم التواصل',
  confirmed: 'مؤكد',
  done: 'مكتمل',
  cancelled: 'ملغى',
};

const NEXT: Record<EventStatus, EventStatus[]> = {
  new: ['contacted', 'cancelled'],
  contacted: ['confirmed', 'cancelled'],
  confirmed: ['done', 'cancelled'],
  done: [],
  cancelled: [],
};

export const allowedNextEvent = (s: EventStatus) => NEXT[s];

export const DUPLICATE_WINDOW_MS = 10 * 60_000;
export const MAX_DAYS_AHEAD = 730;