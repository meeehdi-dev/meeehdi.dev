FROM node:26.15.1-alpine AS base

ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME/bin:$PATH"
# Node 26+ images no longer ship Corepack.
RUN npm install -g corepack && corepack enable

WORKDIR /app


FROM base AS build

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm run build


FROM base AS production

ENV NODE_ENV=production

COPY --from=build /app/.output /app

USER node

EXPOSE 3000/tcp

ENTRYPOINT [ "node", "/app/server/index.mjs" ]
