# Etapa de construcción (Build)
FROM node:20-alpine AS build

WORKDIR /app

# Copiamos package.json y package-lock.json (si existe)
COPY package*.json ./

# Instalamos las dependencias
RUN npm install

# Copiamos el resto del código
COPY . .

# Pasamos las variables de entorno para que Vite pueda inyectarlas en la app (opcional si lo configuras en Easypanel, 
# pero útil para que el build sepa qué hacer. Aunque Vite inyecta las variables de VITE_ en build time, Easypanel expone los secrets al build process).
ARG VITE_N8N_WEBHOOK_URL
ENV VITE_N8N_WEBHOOK_URL=$VITE_N8N_WEBHOOK_URL

# Construimos la aplicación para producción (esto crea la carpeta /dist)
RUN npm run build

# Etapa de Servidor (Nginx)
FROM nginx:alpine

# Copiamos el resultado de la construcción /dist a la carpeta pública de Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Configuramos Nginx para que soporte el enrutamiento de la SPA (React Auth/Router si lo tuviera)
RUN echo 'server { \
    listen 80; \
    location / { \
        root   /usr/share/nginx/html; \
        index  index.html index.htm; \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

# Exponemos el puerto 80 (el que configuraremos en Easypanel)
EXPOSE 80

# Comando para iniciar Nginx
CMD ["nginx", "-g", "daemon off;"]
