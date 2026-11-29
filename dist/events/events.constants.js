export const STATUS_LABEL = {
    new: 'بانتظار التواصل',
    contacted: 'تم التواصل',
    confirmed: 'مؤكد',
    done: 'مكتمل',
    cancelled: 'ملغى',
};
const NEXT = {
    new: ['contacted', 'cancelled'],
    contacted: ['confirmed', 'cancelled'],
    confirmed: ['done', 'cancelled'],
    done: [],
    cancelled: [],
};
export const allowedNextEvent = (s) => NEXT[s];
export const DUPLICATE_WINDOW_MS = 10 * 60_000;
export const MAX_DAYS_AHEAD = 730;
//# sourceMappingURL=events.constants.js.map