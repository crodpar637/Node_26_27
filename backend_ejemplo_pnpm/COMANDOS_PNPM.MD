### Creación del proyecto
```
md proyecto
cd proyecto
pnpm init
```

### Libreria para gestionar ficheros de configuración
```
pnpm add dotenv
```

### Instalar nodemon 
```
pnpm add -D nodemon
```

### Crear un script para desarrollo en package.json
```
 "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  ```

### Crear fichero .env.development con las variables de entorno de desarrollo
### Este es el fichero que se usa con pnpm run dev
### El fichero .env.production se usa con pnpm start
```
# Configuración de la base de datos
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=test
DB_NAME=bar
DB_PORT=3306
# Otras configuraciones
PORT=3000
```

### Instalación y configuración de librerías para manejar la base de datos
```
pnpm add mysql2 sequelize sequelize-auto
```

// Configurar ./config/sequelize.js y ./config/sequelize-auto.js con parámetros de bbdd
// Utilizar para ello los parámetros definidos en los ficheros de entorno .env

// Probar la conexion
```
node ./config/sequelize.js
```

//Generar los modelos a partir de la estructura de la base de datos (ingeniería inversa)
```
node ./config/sequelize-auto.js
```

### Instalar express, cors
```
pnpm add express cors
```

### Ejecutar proyecto
```
pnpm run dev
```

### Instalar librerías para montar un sistema de autentificación basado en JWT
```
pnpm add jsonwebtoken cookie-parser bcrypt
```


