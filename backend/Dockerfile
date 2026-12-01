FROM node:24-bookworm-slim
WORKDIR /app
COPY backend/package*.json ./
RUN npm install --no-audit --no-fund
COPY backend/ ./
COPY data/mock.ts /tmp/igenco-seed.ts
RUN node --input-type=module -e "import {writeFileSync} from 'node:fs'; import {products,posts,cases} from '/tmp/igenco-seed.ts'; writeFileSync('src/seed.json', JSON.stringify({products,posts:posts.map(({publishedAt,...post})=>({...post,displayDate:publishedAt})),cases}));"
ENV NODE_ENV=production STRAPI_TELEMETRY_DISABLED=true
RUN mkdir -p public/uploads && npm run build
EXPOSE 1337
CMD ["npm", "start"]
