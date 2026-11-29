// سوريا على UTC+3 ثابتاً (بدون توقيت صيفي). عدّله إن تغيّر
const SYRIA_UTC_OFFSET_H = 3;

export function startOfTodayInSyria(): Date {
  const shifted = new Date(Date.now() + SYRIA_UTC_OFFSET_H * 3_600_000);
  shifted.setUTCHours(0, 0, 0, 0);
  return new Date(shifted.getTime() - SYRIA_UTC_OFFSET_H * 3_600_000);
}

/** تاريخ اليوم بتوقيت دمشق بصيغة YYYY-MM-DD */
export function todayYmdInSyria(): string {
  return new Date(Date.now() + SYRIA_UTC_OFFSET_H * 3_600_000).toISOString().slice(0, 10);
}