# ========================
# Builder Stage
# ========================
FROM oven/bun:1 AS builder

WORKDIR /app
COPY package.json bun.lockb* ./
RUN bun install --frozen-lockfile
COPY . .
RUN bun run build

# ========================
# Production Stage (Slim)
# ========================
FROM oven/bun:1-slim AS production

WORKDIR /app

COPY --from=builder /app/.output ./.output
COPY --from=builder /app/package.json ./package.json

COPY package.json bun.lockb* ./
RUN bun install --production --frozen-lockfile

EXPOSE 3000

CMD ["bun", ".output/server/index.mjs"]
