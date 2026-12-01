FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN node -e "const fs=require('fs');const p='server/utils/strapiAdmin.ts';const s=fs.readFileSync(p,'utf8');fs.writeFileSync(p,s.replace('return (config.public.strapiUrl','return process.env.STRAPI_INTERNAL_URL || (config.public.strapiUrl'));"
RUN npm run build
FROM node:22-bookworm-slim
WORKDIR /app
COPY --from=build /app/.output ./.output
ENV HOST=0.0.0.0 PORT=3000
CMD ["node",".output/server/index.mjs"]
