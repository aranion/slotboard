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
COPY apps/shell ./apps/shell
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm --filter @slotboard/shell build

FROM base AS runner
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
COPY --from=build /app/apps/shell/.next/standalone ./
COPY --from=build /app/apps/shell/.next/static ./apps/shell/.next/static
EXPOSE 3000
CMD ["node", "apps/shell/server.js"]
