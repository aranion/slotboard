FROM node:22-alpine AS base
RUN npm i -g pnpm@10.34.9
ENV HUSKY=0
WORKDIR /app

FROM base AS deps
COPY pnpm-workspace.yaml pnpm-lock.yaml package.json .npmrc ./
COPY packages/config/package.json ./packages/config/
COPY packages/contracts/package.json ./packages/contracts/
COPY packages/fixtures/package.json ./packages/fixtures/
COPY packages/ui/package.json ./packages/ui/
COPY apps/shell/package.json ./apps/shell/
COPY services/api/package.json ./services/api/
RUN pnpm install --frozen-lockfile

FROM deps AS build
COPY packages ./packages
COPY services/api ./services/api
RUN pnpm --filter @slotboard/api build

FROM base AS runner
ENV NODE_ENV=production
WORKDIR /app/services/api
COPY --from=build /app/node_modules /app/node_modules
COPY --from=build /app/services/api/node_modules ./node_modules
COPY --from=build /app/services/api/package.json ./package.json
COPY --from=build /app/services/api/dist ./dist
EXPOSE 4000
CMD ["node", "dist/server.js"]
