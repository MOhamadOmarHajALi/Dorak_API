
import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client.js';

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

const categories = [
  { name: 'ألعاب عائلية', slug: 'family-games' },
  { name: 'ألعاب استراتيجية', slug: 'strategy-games' },
  { name: 'ألعاب أطفال', slug: 'kids-games' },
  { name: 'ألعاب جماعية', slug: 'party-games' },
];

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name },
      create: category,
    });

    console.log(`Seeded: ${category.name}`);
  }

  console.log('Categories seed completed successfully.');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
