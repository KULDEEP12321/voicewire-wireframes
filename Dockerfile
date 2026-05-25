# =============================================================================
# voicewire-wireframes — multi-stage production image
# Stage 1 (build): Node 20 alpine, npm ci, tsc + vite build
# Stage 2 (serve): nginx alpine, static dist/, ~25 MB final image
# =============================================================================

# -----------------------------------------------------------------------------
# Stage 1: build
# -----------------------------------------------------------------------------
FROM node:20-alpine AS build

WORKDIR /app

# Install deps first for layer caching — package files change less than src
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

# Copy the rest of the source
COPY tsconfig.json tsconfig.node.json vite.config.ts index.html ./
COPY public ./public
COPY src ./src

# Typecheck + production build
RUN npm run build

# -----------------------------------------------------------------------------
# Stage 2: serve
# -----------------------------------------------------------------------------
FROM nginx:1.27-alpine AS serve

# Replace nginx default config with our SPA-friendly one
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the built artifacts from the build stage
COPY --from=build /app/dist /usr/share/nginx/html

# Healthcheck — nginx returns 200 on the index when healthy
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q --spider http://localhost/ || exit 1

EXPOSE 80

# nginx alpine default CMD already starts nginx in foreground
