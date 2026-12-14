# Stage 1: Backend build/check
FROM node:22-slim AS base
WORKDIR /app/api
COPY api/package.json api/yarn.lock ./
RUN yarn install && yarn add jsonwebtoken mysql2
COPY api/ .
RUN node --check ./index.js

# Stage 2: Frontend build
FROM node:22-slim AS target
WORKDIR /app/front
COPY front/package.json front/yarn.lock* front/package-lock.json* ./
RUN yarn install
COPY front/ .

# Stage 3: Combined runtime
FROM node:22-slim
WORKDIR /app
COPY --from=base /app/api ./api
COPY --from=target /app/front ./front
RUN mkdir -p /app/front/public/upload
ENV HOST=0.0.0.0
ENV PORT=3000
EXPOSE 3000 8800
CMD ["sh", "-c", "cd /app/api && node index.js & cd /app/front && yarn start"]