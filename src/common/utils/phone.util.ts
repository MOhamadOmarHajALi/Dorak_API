/** يقبل 0944123456 أو +963944123456 أو 00963944123456 ويحفظ بصيغة +963944123456 */
export function normalizeSyrianPhone(raw: string): string | null {
  const d = raw.replace(/[\s\-()]/g, '');
  const m = d.match(/^(?:\+963|00963|0)?(9\d{8})$/);
  return m ? `+963${m[1]}` : null;
}