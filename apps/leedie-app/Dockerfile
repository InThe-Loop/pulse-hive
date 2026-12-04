FROM node:22-alpine

WORKDIR /app

RUN corepack enable

COPY . .

RUN pnpm install --filter leedie-app... --frozen-lockfile

EXPOSE 3000

CMD ["pnpm", "--filter", "leedie-app", "dev", "--hostname", "0.0.0.0"]
