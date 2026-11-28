/** يحافظ على الحروف العربية واللاتينية والأرقام ويحوّل الباقي إلى شرطة */
export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')      // حذف التشكيل
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}