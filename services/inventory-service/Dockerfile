FROM node:20-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN corepack enable && pnpm install --prod

COPY dist ./dist

CMD ["node", "dist/server.js"]
