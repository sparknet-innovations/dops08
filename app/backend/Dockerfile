# ----------------------------
# Stage 1: Build Dependencies
# ----------------------------
FROM node:18-alpine AS builder

# Set working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json first (for better caching)
COPY package*.json ./

# Install dependencies
RUN oryx build /app --platform nodejs

# Copy the rest of the backend files
COPY . .

# ----------------------------
# Stage 2: Run Application
# ----------------------------
FROM node:18-alpine

# Set working directory
WORKDIR /usr/src/app

# Copy only necessary build artifacts from builder stage
COPY --from=builder /usr/src/app ./

# Expose backend port
EXPOSE 5001

# Start the app
CMD ["node", "server.js"]
