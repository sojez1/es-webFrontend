# ETAPE 1: BUILDER L'APPLICATION

FROM node:20-alpine AS es-build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# ETAPE 2: SERVIR L'APPLICATION AVEC NGINX
FROM nginx:alpine
COPY --from=es-build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]

