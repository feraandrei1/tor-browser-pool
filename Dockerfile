FROM alpine:edge

RUN apk add --no-cache \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ca-certificates \
    ttf-freefont \
    nodejs \
    npm \
    tor

ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
ENV NODE_ENV=production

WORKDIR /app

COPY package.json .
RUN npm install

COPY core ./core
COPY services ./services
COPY utils ./utils
COPY index.js .
COPY urls.txt .

CMD ["node", "index.js"]
