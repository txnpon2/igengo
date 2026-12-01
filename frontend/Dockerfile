FROM node:22-bookworm-slim AS base
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm ci --no-audit --no-fund
COPY frontend/ ./
COPY data/ ../data/

FROM base AS build
RUN npm run build

FROM node:22-bookworm-slim AS prod
WORKDIR /app/frontend
COPY --from=build /app/frontend/.output ./.output
ENV HOST=0.0.0.0 PORT=3000
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
