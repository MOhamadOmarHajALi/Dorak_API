import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaPg } from '@prisma/adapter-pg';
import { GOVERNORATES } from '../src/common/config/governorates.js';
import { PrismaClient } from '../src/generated/prisma/client.js';
import type { Governorate, OrderStatus } from '../src/generated/prisma/client.js';

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set');

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
const args = process.argv.slice(2);
const has = (flag: string) => args.includes(flag);
const isProd = process.env.NODE_ENV === 'production';
const DAY = 86_400_000;

// ============================================================ البيانات الأساسية
const CATEGORIES = [
  { name: 'سهرات عائلية', slug: 'family-nights' },
  { name: 'ألعاب استراتيجية', slug: 'strategy-games' },
  { name: 'تحدي وسرعة', slug: 'challenge-speed' },
  { name: 'ذكاء وألغاز', slug: 'puzzles-brain' },
];

type MiniGame = [name: string, description: string, singlePurchasePrice: number, checklist: string[]];

interface SeedProduct {
  type: 'package' | 'strategy_game';
  category: string;               // slug التصنيف
  name: string;
  slug: string;
  description: string;
  ageMin: number;
  playersMin: number;
  playersMax: number;
  playTime: number;
  rentalPrice: number;
  purchasePrice: number;
  quantity: number;
  games?: MiniGame[];             // للباقة: 3 بالضبط
  checklist?: string[];           // للاستراتيجية
}

const BASIC = ['القطع الأساسية', 'دليل القواعد'];

// بيانات تجريبية: يستبدلها فريق التسويق بالتشكيلة والأسعار النهائية
const PRODUCTS: SeedProduct[] = [
  {
    type: 'package', category: 'family-nights', name: 'باقة سهرة العائلة', slug: 'family-night-pack',
    description: 'ثلاث ألعاب جماعية سريعة التعلم وممتعة لجميع الأعمار.',
    ageMin: 8, playersMin: 2, playersMax: 6, playTime: 30, rentalPrice: 65_000, purchasePrice: 280_000, quantity: 5,
    games: [
      ['أونو', 'لعبة ورق سريعة التعلم للجميع', 35_000, ['البطاقات', 'دليل القواعد']],
      ['كودنيمز', 'لعبة كلمات جماعية بفريقين', 120_000, ['بطاقات الكلمات', 'بطاقات المفاتيح', 'بطاقات العملاء', 'دليل القواعد']],
      ['دوبل', 'لعبة مطابقة رموز سريعة', 45_000, ['البطاقات', 'العلبة', 'دليل القواعد']],
    ],
  },
  {
    type: 'package', category: 'challenge-speed', name: 'باقة تحدي الأصدقاء', slug: 'friends-challenge-pack',
    description: 'ثلاث ألعاب خداع وتحدٍّ للتجمعات.',
    ageMin: 12, playersMin: 3, playersMax: 10, playTime: 45, rentalPrice: 70_000, purchasePrice: 310_000,
    quantity: 0,   // غير متاحة عمداً لاختبار حالة «غير متاح» والبدائل
    games: [
      ['أفالون', 'لعبة خداع اجتماعي بفريقين سريين', 90_000, BASIC],
      ['سباي فول', 'لعبة تخمين: من هو الجاسوس؟', 70_000, BASIC],
      ['إكسبلودنغ كيتنز', 'لعبة ورق سريعة وفوضوية', 60_000, BASIC],
    ],
  },
  {
    type: 'package', category: 'puzzles-brain', name: 'باقة الذكاء والألغاز', slug: 'brain-puzzles-pack',
    description: 'ثلاث ألعاب تفكير ومنطق خفيفة.',
    ageMin: 8, playersMin: 1, playersMax: 4, playTime: 30, rentalPrice: 60_000, purchasePrice: 260_000, quantity: 3,
    games: [
      ['كويركل', 'ترتيب مجسمات ملوّنة بالأنماط', 85_000, BASIC],
      ['يوبونغو', 'ألغاز تركيب قطع ضد الوقت', 80_000, BASIC],
      ['سِت', 'مطابقة أنماط سريعة', 50_000, BASIC],
    ],
  },
  {
    type: 'package', category: 'challenge-speed', name: 'باقة السرعة والمرح', slug: 'speed-fun-pack',
    description: 'ثلاث ألعاب سرعة وردود أفعال.',
    ageMin: 7, playersMin: 2, playersMax: 8, playTime: 20, rentalPrice: 55_000, purchasePrice: 240_000, quantity: 2,
    games: [
      ['جنغل سبيد', 'لعبة التقاط الطوطم الأسرع', 75_000, BASIC],
      ['هالي غالي', 'لعبة جرس وبطاقات سريعة', 65_000, BASIC],
      ['تابو', 'لعبة وصف الكلمات الممنوعة', 55_000, BASIC],
    ],
  },
  {
    type: 'strategy_game', category: 'strategy-games', name: 'كاتان (Catan)', slug: 'catan',
    description: 'لعبة استراتيجية للتجارة وبناء المستوطنات.',
    ageMin: 10, playersMin: 3, playersMax: 4, playTime: 75, rentalPrice: 55_000, purchasePrice: 480_000, quantity: 2,
    checklist: ['اللوح', 'البطاقات', 'القطع', 'دليل القواعد'],
  },
  {
    type: 'strategy_game', category: 'strategy-games', name: 'أزول (Azul)', slug: 'azul',
    description: 'لعبة تركيب بلاط ملوّن بأسلوب استراتيجي أنيق.',
    ageMin: 8, playersMin: 2, playersMax: 4, playTime: 45, rentalPrice: 50_000, purchasePrice: 420_000, quantity: 3,
    checklist: ['البلاطات', 'اللوحات', 'دليل القواعد'],
  },
  {
    type: 'strategy_game', category: 'strategy-games', name: 'سبليندر (Splendor)', slug: 'splendor',
    description: 'لعبة جمع جواهر وبناء محرك اقتصادي.',
    ageMin: 10, playersMin: 2, playersMax: 4, playTime: 30, rentalPrice: 45_000, purchasePrice: 390_000, quantity: 5,
    checklist: ['الجواهر', 'البطاقات', 'دليل القواعد'],
  },
  {
    type: 'strategy_game', category: 'strategy-games', name: 'كاركاسون (Carcassonne)', slug: 'carcassonne',
    description: 'لعبة بناء خريطة بالقطع ومنافسة على المدن والطرق.',
    ageMin: 7, playersMin: 2, playersMax: 5, playTime: 40, rentalPrice: 50_000, purchasePrice: 400_000, quantity: 2,
    checklist: ['قطع الخريطة', 'الأتباع', 'دليل القواعد'],
  },
];

// ============================================================ البيانات التجريبية (--demo)
const DEMO_DOMAIN = '@demo.dorak.sy';
const DEMO_PASSWORD = 'Demo1234';

interface DemoCustomer { key: string; first: string; last: string; gov: Governorate; dob: string; address: string }

const CUSTOMERS: DemoCustomer[] = [
  { key: 'c1', first: 'سامر', last: 'الحلبي', gov: 'Aleppo', dob: '1992-03-14', address: 'حلب - الفرقان - شارع الجمعيات - بناء 12' },
  { key: 'c2', first: 'لينا', last: 'الشامي', gov: 'Damascus', dob: '1990-07-22', address: 'دمشق - المزة - شارع الفيلات - بناء 5' },
  { key: 'c3', first: 'كريم', last: 'ناصر', gov: 'Aleppo', dob: '1995-11-02', address: 'حلب - العزيزية - قرب الساحة - بناء 8' },
  { key: 'c4', first: 'نور', last: 'الهدى', gov: 'Latakia', dob: '1998-01-30', address: 'اللاذقية - الزراعة - شارع 8 آذار - بناء 3' },
  { key: 'c5', first: 'طارق', last: 'علي', gov: 'Homs', dob: '1987-09-09', address: 'حمص - الوعر - الحي الثالث - بناء 20' },
  { key: 'c6', first: 'ريم', last: 'القاسم', gov: 'Damascus', dob: '2001-05-18', address: 'دمشق - المالكي - شارع الجلاء - بناء 14' },
  { key: 'c7', first: 'هادي', last: 'مراد', gov: 'Aleppo', dob: '1993-12-27', address: 'حلب - الشهباء - شارع النيل - بناء 6' },
  { key: 'c8', first: 'دانة', last: 'خليل', gov: 'Latakia', dob: '1996-04-04', address: 'اللاذقية - الصليبة - قرب السوق - بناء 9' },
];

interface OrderSpec {
  key: string;
  customer: string;
  type: 'rent' | 'buy';
  source?: 'post_rental_buy';     // الافتراضي catalog_cart
  product: string;                // slug
  gameSlot?: 1 | 2 | 3;           // للشراء بعد التجربة: اللعبة الصغيرة
  related?: string;               // مفتاح طلب الإيجار الأصلي
  status: OrderStatus;
  daysAgo: number;
}

// مرتّبة من الأقدم إلى الأحدث. طلب «بعد التجربة» يأتي دائماً بعد طلب إيجاره
const ORDERS: OrderSpec[] = [
  { key: 'o1', customer: 'c5', type: 'rent', product: 'family-night-pack', status: 'Returned_Completed', daysAgo: 20 },
  { key: 'o2', customer: 'c1', type: 'rent', product: 'catan', status: 'Returned_Completed', daysAgo: 18 },
  { key: 'o3', customer: 'c4', type: 'rent', product: 'family-night-pack', status: 'Returned_Completed', daysAgo: 16 },
  { key: 'o4', customer: 'c4', type: 'buy', source: 'post_rental_buy', product: 'family-night-pack', gameSlot: 2, related: 'o3', status: 'Purchased_Completed', daysAgo: 14 },
  { key: 'o5', customer: 'c1', type: 'rent', product: 'azul', status: 'Returned_Completed', daysAgo: 12 },
  { key: 'o6', customer: 'c2', type: 'buy', product: 'catan', status: 'Purchased_Completed', daysAgo: 10 },
  { key: 'o7', customer: 'c6', type: 'rent', product: 'brain-puzzles-pack', status: 'Returned_Completed', daysAgo: 9 },
  { key: 'o8', customer: 'c1', type: 'rent', product: 'family-night-pack', status: 'Returned_Completed', daysAgo: 8 },
  { key: 'o9', customer: 'c1', type: 'buy', source: 'post_rental_buy', product: 'family-night-pack', gameSlot: 3, related: 'o8', status: 'Purchased_Completed', daysAgo: 6 },
  { key: 'o10', customer: 'c3', type: 'rent', product: 'speed-fun-pack', status: 'Rental_Active', daysAgo: 5 },
  { key: 'o11', customer: 'c7', type: 'rent', product: 'splendor', status: 'Rental_Active', daysAgo: 4 },
  { key: 'o12', customer: 'c8', type: 'rent', product: 'azul', status: 'Cancelled', daysAgo: 4 },
  { key: 'o13', customer: 'c3', type: 'rent', product: 'carcassonne', status: 'Out_for_Delivery', daysAgo: 2 },
  { key: 'o14', customer: 'c2', type: 'buy', product: 'azul', status: 'Confirmed', daysAgo: 2 },
  { key: 'o15', customer: 'c3', type: 'buy', source: 'post_rental_buy', product: 'speed-fun-pack', gameSlot: 1, related: 'o10', status: 'Pending_Contact', daysAgo: 1 },
  { key: 'o16', customer: 'c6', type: 'rent', product: 'family-night-pack', status: 'Pending_Contact', daysAgo: 1 },
  { key: 'o17', customer: 'c5', type: 'buy', product: 'splendor', status: 'Pending_Contact', daysAgo: 0.5 },
  { key: 'o18', customer: 'c8', type: 'rent', product: 'brain-puzzles-pack', status: 'Pending_Contact', daysAgo: 0.2 },
  { key: 'o19', customer: 'c1', type: 'rent', product: 'family-night-pack', status: 'Pending_Contact', daysAgo: 0.05 },
];

interface EventSpec {
  name: string; organization?: string; type: 'event' | 'b2b'; gov: Governorate; people: number;
  inDays?: number; details: string; phone: string;
  status: 'new' | 'contacted' | 'confirmed' | 'done' | 'cancelled'; daysAgo: number; notes?: string;
}

const EVENTS: EventSpec[] = [
  { name: 'مقهى النخبة', organization: 'مقهى النخبة', type: 'b2b', gov: 'Aleppo', people: 40, inDays: 25,
    details: 'نريد اشتراكاً أسبوعياً بألعاب للمقهى', phone: '+963991000001', status: 'new', daysAgo: 1 },
  { name: 'أ. مها الخطيب', organization: 'مدرسة الأمل الخاصة', type: 'b2b', gov: 'Damascus', people: 120, inDays: 40,
    details: 'نشاط ألعاب لصفوف الإعدادي ضمن أسبوع الأنشطة', phone: '+963991000002', status: 'contacted', daysAgo: 3,
    notes: 'تم الاتصال، تنتظر موافقة الإدارة' },
  { name: 'يوسف درويش', type: 'event', gov: 'Aleppo', people: 15, inDays: 10,
    details: 'سهرة عيد ميلاد في المنزل بألعاب جماعية', phone: '+963991000003', status: 'confirmed', daysAgo: 5,
    notes: 'تأكد الموعد مع المندوب' },
  { name: 'شركة بدائل التقنية', organization: 'شركة بدائل التقنية', type: 'event', gov: 'Latakia', people: 30, inDays: 18,
    details: 'نشاط بناء فريق للموظفين', phone: '+963991000004', status: 'new', daysAgo: 0.1 },
  { name: 'مقهى الياسمين', organization: 'مقهى الياسمين', type: 'b2b', gov: 'Homs', people: 25,
    details: 'تجربة ألعاب لمدة شهر', phone: '+963991000005', status: 'done', daysAgo: 12 },
  { name: 'عائلة الأحمد', type: 'event', gov: 'Damascus', people: 12, inDays: 7,
    details: 'سهرة عائلية بمناسبة نجاح', phone: '+963991000006', status: 'cancelled', daysAgo: 8,
    notes: 'ألغى العميل الموعد' },
];

// ============================================================ مساعدات
const ymdFromNow = (days: number) => new Date(Date.now() + days * DAY).toISOString().slice(0, 10);
const ACTIVE: OrderStatus[] = ['Pending_Contact', 'Confirmed', 'Out_for_Delivery', 'Rental_Active'];

function validate() {
  for (const p of PRODUCTS) {
    if (p.type === 'package' && p.games?.length !== 3) throw new Error(`Package "${p.slug}" must have 3 games`);
    if (p.type === 'strategy_game' && p.games) throw new Error(`"${p.slug}" is a strategy game, no mini games allowed`);
  }
  const keys = new Set<string>();
  for (const o of ORDERS) {
    if (keys.has(o.key)) throw new Error(`Duplicate order key ${o.key}`);
    if (o.related && !keys.has(o.related)) throw new Error(`Order ${o.key} must come after ${o.related}`);
    if (o.source === 'post_rental_buy' && !o.related) throw new Error(`Order ${o.key} needs a related order`);
    keys.add(o.key);
  }
}

// ============================================================ التنفيذ
async function reset() {
  if (isProd && !has('--force')) throw new Error('--reset is blocked in production, add --force if you are sure');
  await prisma.$executeRawUnsafe(
    'TRUNCATE TABLE "OrderItem", "Order", "Session", "EventRequest", "PackageGame", "Product", "Category", "User" RESTART IDENTITY CASCADE',
  );
  console.log('Reset done: all tables truncated');
}

async function seedBase() {
  const categoryId = new Map<string, string>();
  for (const c of CATEGORIES) {
    const row = await prisma.category.upsert({ where: { slug: c.slug }, update: {}, create: c });
    categoryId.set(c.slug, row.id);
  }

  let created = 0;
  let skipped = 0;
  for (const p of PRODUCTS) {
    const exists = await prisma.product.findUnique({ where: { slug: p.slug }, select: { id: true } });
    if (exists) { skipped++; continue; }

    await prisma.product.create({
      data: {
        categoryId: categoryId.get(p.category)!,
        productType: p.type,
        name: p.name,
        slug: p.slug,
        description: p.description,
        ageMin: p.ageMin,
        playersMin: p.playersMin,
        playersMax: p.playersMax,
        playTime: p.playTime,
        rentalPrice: p.rentalPrice,
        purchasePrice: p.purchasePrice,
        componentsChecklist: p.type === 'strategy_game' ? p.checklist : undefined,
        images: [],
        totalQuantity: p.quantity,
        availableQuantity: p.quantity,
        games: p.games
          ? {
              create: p.games.map(([name, description, singlePurchasePrice, componentsChecklist], i) => ({
                slotOrder: i + 1, name, description, singlePurchasePrice, componentsChecklist,
              })),
            }
          : undefined,
      },
    });
    created++;
  }
  console.log(`Base: ${CATEGORIES.length} categories, products created ${created}, skipped ${skipped}`);

  await ensureAdmin();
}

async function ensureAdmin() {
  const email = process.env.ADMIN_EMAIL?.toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    console.warn('ADMIN_EMAIL / ADMIN_PASSWORD not set: admin skipped');
    return;
  }
  const exists = await prisma.user.findFirst({ where: { email, deletedAt: null } });
  if (exists) { console.log(`Admin already exists: ${email}`); return; }

  await prisma.user.create({
    data: {
      firstName: 'Admin', lastName: 'Dorak', dateOfBirth: new Date('1990-01-01'),
      phone: process.env.ADMIN_PHONE ?? '+963900000000',
      email, governorate: 'Damascus', role: 'admin', passwordHash: await bcrypt.hash(password, 12),
    },
  });
  console.log(`Admin created: ${email}`);
}

async function seedDemo() {
  if (isProd && !has('--force')) throw new Error('--demo is blocked in production (demo users share a known password)');

  const already = await prisma.user.count({ where: { email: { endsWith: DEMO_DOMAIN }, deletedAt: null } });
  if (already > 0) {
    console.log('Demo data already present. Use --reset --demo to rebuild');
    return;
  }

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);

  await prisma.$transaction(
    async (tx) => {
      // ---- العملاء
      const users = new Map<string, { id: string; c: DemoCustomer; phone: string }>();
      for (let i = 0; i < CUSTOMERS.length; i++) {
        const c = CUSTOMERS[i];
        const phone = `+96399000000${i + 1}`;
        const u = await tx.user.create({
          data: {
            firstName: c.first, lastName: c.last, dateOfBirth: new Date(`${c.dob}T00:00:00.000Z`),
            phone, email: `${c.key}${DEMO_DOMAIN}`, governorate: c.gov, passwordHash, role: 'customer',
            createdAt: new Date(Date.now() - 30 * DAY),
          },
        });
        users.set(c.key, { id: u.id, c, phone });
      }

      // ---- المنتجات
      const list = await tx.product.findMany({ include: { games: { orderBy: { slotOrder: 'asc' } } } });
      const bySlug = new Map(list.map((p) => [p.slug, p]));

      // ---- الطلبات (+ حساب أثرها على المخزون بقواعد النظام نفسها)
      const delta = new Map<string, { total: number; avail: number }>();
      const bump = (productId: string, total: number, avail: number) => {
        const d = delta.get(productId) ?? { total: 0, avail: 0 };
        d.total += total;
        d.avail += avail;
        delta.set(productId, d);
      };

      const orderId = new Map<string, string>();
      const sorted = [...ORDERS].sort((a, b) => b.daysAgo - a.daysAgo);

      for (const s of sorted) {
        const customer = users.get(s.customer);
        const product = bySlug.get(s.product);
        if (!customer || !product) throw new Error(`Order ${s.key}: unknown customer or product`);

        const fromPost = s.source === 'post_rental_buy';
        let title = product.name;
        let unit = s.type === 'rent' ? product.rentalPrice.toNumber() : product.purchasePrice.toNumber();
        let packageGameId: string | null = null;

        if (fromPost && s.gameSlot) {
          const g = product.games[s.gameSlot - 1];
          if (!g) throw new Error(`Order ${s.key}: product has no game in slot ${s.gameSlot}`);
          title = g.name;
          unit = g.singlePurchasePrice.toNumber();
          packageGameId = g.id;
        }

        const fee = fromPost ? 0 : GOVERNORATES[customer.c.gov].deliveryFee;
        const created = await tx.order.create({
          data: {
            userId: customer.id, orderType: s.type, orderSource: fromPost ? 'post_rental_buy' : 'catalog_cart',
            relatedOrderId: s.related ? orderId.get(s.related) : null,
            governorate: customer.c.gov, addressDetails: customer.c.address, phone: customer.phone,
            subtotal: unit, deliveryFee: fee, grandTotal: unit + fee, status: s.status,
            createdAt: new Date(Date.now() - s.daysAgo * DAY),
            items: { create: [{ productId: product.id, packageGameId, snapshotTitle: title, unitPriceSnapshot: unit }] },
          },
          select: { id: true },
        });
        orderId.set(s.key, created.id);

        if (!fromPost) {                                  // طلبات «بعد التجربة» لا تمس المخزون
          if (ACTIVE.includes(s.status)) bump(product.id, 0, -1);
          if (s.status === 'Purchased_Completed') bump(product.id, -1, -1);
        }
      }

      // ---- تطبيق أثر المخزون بعد التحقق أنه لن يصبح سالباً
      const byId = new Map(list.map((p) => [p.id, p]));
      for (const [productId, d] of delta) {
        const p = byId.get(productId)!;
        if (p.availableQuantity + d.avail < 0 || p.totalQuantity + d.total < 0) {
          throw new Error(`Demo orders exceed the stock of "${p.slug}"`);
        }
        await tx.product.update({
          where: { id: productId },
          data: { totalQuantity: { increment: d.total }, availableQuantity: { increment: d.avail } },
        });
      }

      // ---- طلبات السهرات وB2B
      await tx.eventRequest.createMany({
        data: EVENTS.map((e) => ({
          name: e.name, organization: e.organization ?? null, requestType: e.type, governorate: e.gov,
          estimatedPeople: e.people,
          requestedDate: e.inDays ? new Date(`${ymdFromNow(e.inDays)}T00:00:00.000Z`) : null,
          details: e.details, phone: e.phone, status: e.status, adminNotes: e.notes ?? null,
          createdAt: new Date(Date.now() - e.daysAgo * DAY),
        })),
      });

      console.log(`Demo: ${CUSTOMERS.length} customers, ${ORDERS.length} orders, ${EVENTS.length} event requests`);
    },
    { timeout: 60_000, maxWait: 10_000 },
  );
}

async function summary() {
  const [categories, products, games, users, orders, events] = await Promise.all([
    prisma.category.count(), prisma.product.count(), prisma.packageGame.count(),
    prisma.user.count(), prisma.order.count(), prisma.eventRequest.count(),
  ]);
  const byStatus = await prisma.order.groupBy({ by: ['status'], _count: { _all: true } });
  console.log(`Totals: categories ${categories}, products ${products}, mini games ${games}, users ${users}, orders ${orders}, events ${events}`);
  if (byStatus.length) console.log('Orders by status:', byStatus.map((s) => `${s.status}=${s._count._all}`).join(', '));
  if (has('--demo')) console.log(`Demo logins: c1${DEMO_DOMAIN} ... c8${DEMO_DOMAIN} / ${DEMO_PASSWORD}`);
}

async function main() {
  validate();
  if (has('--reset')) await reset();
  await seedBase();
  if (has('--demo')) await seedDemo();
  await summary();
}

main()
  .catch((e) => { console.error('Seed failed:', e?.message ?? e); process.exitCode = 1; })
  .finally(() => prisma.$disconnect());