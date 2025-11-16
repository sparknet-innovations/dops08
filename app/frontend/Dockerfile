# ----------------------------
# Stage 1: Build React App
# ----------------------------
FROM node:18-alpine AS builder

WORKDIR /app

# Copy dependency files first
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy all source files
COPY . .


# Build production files
RUN npm run build

# ----------------------------
# Stage 2: Serve using Nginx
# ----------------------------
FROM nginx:stable-alpine

# Copy React build to Nginx HTML directory
COPY --from=builder /app/build /usr/share/nginx/html

# Copy a basic Nginx config (optional)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
