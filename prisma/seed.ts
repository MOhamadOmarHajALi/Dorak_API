import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';

if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL غير معرّف');

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });
const args = process.argv.slice(2);

// ============================================================ البيانات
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

// ============================================================ التنفيذ
async function reset() {
  if (process.env.NODE_ENV === 'production' && !args.includes('--force')) {
    throw new Error('--reset ممنوع في الإنتاج (أضف --force إن كنت متأكداً)');
  }
  try {
    await prisma.$transaction([
      prisma.packageGame.deleteMany(),
      prisma.product.deleteMany(),
      prisma.category.deleteMany(),
    ]);
    console.log('🧹 تم حذف المنتجات والتصنيفات');
  } catch (e: any) {
    if (e?.code === 'P2003') {
      throw new Error('توجد طلبات مرتبطة بالمنتجات. في التطوير استخدم: npx prisma migrate reset ثم npx prisma db seed');
    }
    throw e;
  }
}

async function main() {
  // تحقق من سلامة البيانات قبل أي كتابة
  for (const p of PRODUCTS) {
    if (p.type === 'package' && p.games?.length !== 3) throw new Error(`الباقة "${p.name}" يجب أن تضم 3 ألعاب`);
    if (p.type === 'strategy_game' && p.games) throw new Error(`"${p.name}" استراتيجية ولا تحتوي ألعاباً فرعية`);
  }

  if (args.includes('--reset')) await reset();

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

  console.log(`✅ التصنيفات: ${CATEGORIES.length} | المنتجات: أُنشئ ${created}، تُخطّي ${skipped} (موجود مسبقاً)`);
}

main()
  .catch((e) => { console.error('❌ فشل الـ Seed:', e.message ?? e); process.exitCode = 1; })
  .finally(() => prisma.$disconnect());