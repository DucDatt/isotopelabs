# Image này vừa có bản build sẵn, vừa có công cụ để tự build lại khi repo đổi (docker/sync.sh).
FROM node:26-trixie-slim
RUN apt-get update \
  && apt-get install -y --no-install-recommends git ca-certificates \
  && rm -rf /var/lib/apt/lists/*
ENV ASTRO_TELEMETRY_DISABLED=1 NPM_CONFIG_UPDATE_NOTIFIER=false
WORKDIR /app
RUN chown node:node /app && mkdir /site && chown node:node /site
USER node
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --no-audit --no-fund && npm cache clean --force
COPY --chown=node:node . .
ARG GIT_SHA=""
RUN GIT_SHA="$GIT_SHA" npm run build
COPY --chmod=755 docker/sync.sh /usr/local/bin/sync-site
CMD ["sync-site"]
