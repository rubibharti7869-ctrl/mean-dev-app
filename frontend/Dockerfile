FROM node:18 AS build

WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps

COPY src ./src

# For simplicity we skip Angular build step and just serve the src via a static server
RUN npm install -g http-server

FROM nginx:alpine
COPY --from=build /app/src /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"] 
