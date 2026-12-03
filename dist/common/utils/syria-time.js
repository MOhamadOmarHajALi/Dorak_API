const SYRIA_UTC_OFFSET_H = 3;
export function startOfTodayInSyria() {
    const shifted = new Date(Date.now() + SYRIA_UTC_OFFSET_H * 3_600_000);
    shifted.setUTCHours(0, 0, 0, 0);
    return new Date(shifted.getTime() - SYRIA_UTC_OFFSET_H * 3_600_000);
}
export function todayYmdInSyria() {
    return new Date(Date.now() + SYRIA_UTC_OFFSET_H * 3_600_000).toISOString().slice(0, 10);
}
//# sourceMappingURL=syria-time.js.map