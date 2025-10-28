# Stage 1: build Angular SSR production
FROM node:22-alpine AS build

WORKDIR /app
ARG ENV_PROFILE=local
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build:${ENV_PROFILE}

# Stage 2: production image
FROM node:22-alpine AS prod

WORKDIR /app
COPY --from=build /app/dist ./dist
COPY package*.json ./
RUN npm ci --only=production
EXPOSE 4000

CMD ["node", "dist/load-balance-ng/server/server.mjs"]
