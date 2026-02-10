FROM node:20-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:20-slim AS runner
WORKDIR /app
# Install OpenSSL for Prisma
RUN apt-get update -y && apt-get install -y openssl ca-certificates

COPY package*.json ./
RUN npm install --production
COPY prisma ./prisma
RUN npx prisma@5.10.2 generate
COPY --from=builder /app/dist ./dist
COPY server.js .

# Create data directory for SQLite persistence
RUN mkdir -p /app/data
ENV DATABASE_URL="file:/app/data/prod.db"

EXPOSE 3001
# Run migrations to create/update DB, then start server
CMD ["/bin/sh", "-c", "npx prisma migrate deploy && node server.js"]
