# Frontend Dockerfile (development-friendly)
FROM node:22-alpine

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml* ./

# Install pnpm if not present
RUN npm install -g pnpm@8

RUN pnpm install --frozen-lockfile --prefer-offline || pnpm install

COPY . .

# The build is optional in dev, but good to have for checking for errors
RUN pnpm run build || true

EXPOSE 3000
CMD ["pnpm", "run", "dev"]
