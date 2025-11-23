FROM node:20-alpine

# Install dependencies sistem yang dibutuhkan untuk "sharp" dan "node-gyp"
RUN apk update && apk add --no-cache build-base gcc autoconf automake zlib-dev libpng-dev nasm bash vips-dev git

ARG NODE_ENV=development
ENV NODE_ENV=${NODE_ENV}

WORKDIR /opt/app

# Copy package.json dan lock file
COPY package.json package-lock.json ./

# Install dependencies Node.js
RUN npm config set fetch-retry-maxtimeout 600000 -g && npm install

# Tambahkan node_modules ke PATH
ENV PATH=/opt/app/node_modules/.bin:$PATH

# Copy sisa source code project
COPY . .
ENV NODE_OPTIONS="--max-old-space-size=4096"

# Build admin panel
RUN npm run build

# Expose port Strapi
EXPOSE 1337

# Jalankan dalam mode development (atau start untuk production)
CMD ["npm", "run", "develop"]
