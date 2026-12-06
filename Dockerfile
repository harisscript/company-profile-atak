# syntax=docker/dockerfile:1.7
# Multi-stage build — docs/planning/07-docker-deployment.md §3
# TODO(R1): pin base image dengan digest (node:24-alpine@sha256:…) — Renovate/Dependabot memperbaruinya.
ARG NODE_IMAGE=node:24-alpine

# ---------- Stage 1: deps ----------
FROM ${NODE_IMAGE} AS deps
WORKDIR /app
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm npm ci

# ---------- Stage 2: builder ----------
FROM ${NODE_IMAGE} AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
# NEXT_PUBLIC_* di-inline saat build → image dibangun per environment
ARG NEXT_PUBLIC_SITE_URL=https://www.attack.or.id
ARG NEXT_PUBLIC_ANALYTICS_URL=
ARG NEXT_PUBLIC_ANALYTICS_ID=
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL} \
    NEXT_PUBLIC_ANALYTICS_URL=${NEXT_PUBLIC_ANALYTICS_URL} \
    NEXT_PUBLIC_ANALYTICS_ID=${NEXT_PUBLIC_ANALYTICS_ID} \
    NEXT_TELEMETRY_DISABLED=1
# Image gagal dibuat bila konten src/data tidak valid
RUN npm run validate:content && npm run build

# ---------- Stage 3: runner ----------
FROM ${NODE_IMAGE} AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0
RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public
USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=20s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/api/health || exit 1
CMD ["node", "server.js"]
