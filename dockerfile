# Build stage
FROM node:alpine3.21 as build 
WORKDIR /app
COPY package*.json  ./
RUN npm ci --only=production
COPY . ./ 

# Multi-stage build 
# Runtime stage
FROM node:alpine3.21 as runtime
WORKDIR /app 
COPY --from=build /app .
EXPOSE 3000
CMD ["node", "app.js"]


# # Build stage
# FROM node:20-alpine3.21 AS build
# WORKDIR /app
# COPY package*.json ./
# RUN npm ci --only=production
# COPY . .

# # Runtime stage
# FROM node:20-alpine3.21 AS runtime
# WORKDIR /app
# COPY --from=build /app .
# EXPOSE 3000
# CMD ["npm", "start"]

# RUN npm run build




