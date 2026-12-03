import type { Governorate } from '../../generated/prisma/client.js';

// أرقام تجريبية: يعتمدها فريق التسويق
export const GOVERNORATES = {
  Aleppo:   { nameAr: 'حلب',      deliveryFee: 15_000 },
  Damascus: { nameAr: 'دمشق',     deliveryFee: 20_000 },
  Latakia:  { nameAr: 'اللاذقية', deliveryFee: 20_000 },
  Homs:     { nameAr: 'حمص',      deliveryFee: 20_000 },
} as const satisfies Record<Governorate, { nameAr: string; deliveryFee: number }>;