import type { EventStatus } from '../generated/prisma/client.js';
export declare const STATUS_LABEL: Record<EventStatus, string>;
export declare const allowedNextEvent: (s: EventStatus) => EventStatus[];
export declare const DUPLICATE_WINDOW_MS: number;
export declare const MAX_DAYS_AHEAD = 730;
