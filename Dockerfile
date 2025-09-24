# =========================
# Multi-stage Dockerfile for both dev and prod
# =========================
FROM node:20-alpine AS base

# Install dependencies
RUN apk add --no-cache libc6-compat openssl

WORKDIR /app

# =========================
# Dependencies stage
# =========================
FROM base AS deps

# Copy package files
COPY package*.json ./
COPY prisma ./prisma/

# Install dependencies based on NODE_ENV
ARG NODE_ENV=development
RUN if [ "$NODE_ENV" = "production" ]; then \
      npm ci --only=production && \
      npm install @prisma/client; \
    else \
      npm install; \
    fi

# Generate Prisma Client
RUN npx prisma generate

# =========================
# Development stage
# =========================
FROM base AS development

# Copy dependencies
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=development
ENV NEXT_TELEMETRY_DISABLED=1
ENV CHOKIDAR_USEPOLLING=true
ENV WATCHPACK_POLLING=true

EXPOSE 3000
EXPOSE 5555

CMD ["npm", "run", "dev"]

# =========================
# Builder stage (for production)
# =========================
FROM base AS builder

# Copy dependencies
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED=1

# Build the application
RUN npm run build

# =========================
# Production stage
# =========================
FROM base AS production

# Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy necessary files from builder
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=deps /app/node_modules/.prisma ./node_modules/.prisma
COPY --from=deps /app/node_modules/@prisma ./node_modules/@prisma
COPY --from=builder /app/prisma ./prisma

# Set permissions
RUN chown -R nextjs:nodejs /app

USER nextjs

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node healthcheck.js || exit 1

CMD ["node", "server.js"]

# The final stage is selected by docker-compose based on target