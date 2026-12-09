import  { Governorate } from '../../generated/prisma/client.js';

// أرقام تجريبية: يعتمدها فريق التسويق
export const GOVERNORATES = {
  Aleppo:   { nameAr: 'حلب',      deliveryFee: 150 },
  Damascus: { nameAr: 'دمشق',     deliveryFee: 200 },
  Latakia:  { nameAr: 'اللاذقية', deliveryFee: 200 },
  Homs:     { nameAr: 'حمص',      deliveryFee: 200 },
} as const satisfies Record<Governorate, { nameAr: string; deliveryFee: number }>;