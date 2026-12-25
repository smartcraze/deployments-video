FROM oven/bun:alpine

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install

COPY index.ts ./

RUN bun run build


ENV PORT=3000
EXPOSE 3000

USER bun

CMD ["bun", "run", "start"]