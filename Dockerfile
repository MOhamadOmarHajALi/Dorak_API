FROM node:22-alpine

WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
RUN npm install --omit=dev --no-audit --no-fund

COPY dist ./dist
COPY prisma ./prisma
COPY prisma*.config.* ./

# إذا كنت تستخدم Prisma وتحتاج توليد العميل أو تشغيل migrations
RUN npx prisma generate

EXPOSE 3000

CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main"]