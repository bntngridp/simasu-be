FROM node:22-bookworm-slim AS dependencies
WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends g++ make python3 \
    && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts \
    && npm_config_nodedir=/usr/local npm rebuild sqlite3 bcrypt

FROM node:22-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    SQLITE_PATH=/data/simasu.db

COPY --from=dependencies /app/node_modules ./node_modules
COPY . .
COPY --chmod=0755 start.sh /usr/local/bin/start-simasu-be
RUN install -d -o node -g node /data /data/uploads \
    && ln -s /data/uploads /app/uploads

USER node
EXPOSE 5001
ENTRYPOINT ["/usr/local/bin/start-simasu-be"]
CMD ["node", "server.js"]
