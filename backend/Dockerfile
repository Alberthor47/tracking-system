# Backend Dockerfile (development-friendly)
FROM node:22-alpine

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml* ./

# Install pnpm if not present
RUN npm install -g pnpm@8

RUN pnpm install --frozen-lockfile --prefer-offline || pnpm install

COPY . .

RUN pnpm run build || true

EXPOSE 4000
CMD ["pnpm", "run", "start:dev"]
