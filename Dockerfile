FROM node:22-alpine

WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
RUN npm install --omit=dev --no-audit --no-fund \
 && npm install --no-save --no-audit --no-fund prisma@^7.10.1

COPY dist ./dist
COPY prisma ./prisma
COPY prisma7.config.ts ./

EXPOSE 3000

CMD ["sh", "-c", "npx prisma migrate deploy --config prisma7.config.ts && node dist/main"]