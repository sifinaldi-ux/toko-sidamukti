# Tahap 1: Build aplikasi
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package.json dan package-lock.json (jika ada)
COPY package*.json ./

# Install dependensi
RUN npm install

# Copy seluruh source code
COPY . .

# Build aplikasi React (Vite output: dist folder)
RUN npm run build

# Tahap 2: Serve build dengan Nginx
FROM nginx:alpine

# Menyalin hasil build dari tahap 1 ke folder nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80 untuk Nginx
EXPOSE 80

# Jalankan Nginx
CMD ["nginx", "-g", "daemon off;"]
