# 1. Usamos una imagen ligera de Node.js
FROM node:24-alpine

# 2. Creamos el directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# 3. Habilitamos pnpm y copiamos los archivos de dependencias para aprovechar la caché
RUN corepack enable && corepack prepare pnpm@12.21.0 --activate
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# 4. Instalamos las dependencias según el lockfile
RUN pnpm install --frozen-lockfile

# 5. Copiamos el resto del código de nuestra app
COPY . .

# 6. Exponemos el puerto que usa tu app (ej. 3000)
EXPOSE 3000

# 7. Comando para arrancar la aplicación
CMD ["pnpm", "start"]