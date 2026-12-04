// Importar librería express --> web server
const express = require("express");
// Importar librería path, para manejar rutas de ficheros en el servidor
const path = require("path");
// Importar libreria CORS
const cors = require("cors");

const { logMensaje } = require("./utils/logger");

// Importar gestores de rutas
const componenteRoutes = require("./routes/componenteRoutes");
const tipoRoutes = require("./routes/tipoRoutes");

const app = express();
const port = process.env.PORT || 3000;

// Configurar middleware para analizar JSON en las solicitudes
app.use(express.json());
// Configurar CORS para admitir cualquier origen
app.use(cors());

// Configurar rutas de la API Rest
app.use("/api/componentes", componenteRoutes);
app.use("/api/tipos", tipoRoutes);
app.use("/api", (req, res) => {
  res.status(404).json({ ok: false, datos: null, mensaje: "Ruta API no encontrada" });
});

// Configurar el middleware para servir archivos estáticos desde el directorio 'public\old_js_vainilla'
app.use(express.static(path.join(__dirname, "public","old_js_vainilla")));

// Ruta para manejar las solicitudes al archivo index.html
// app.get('/', (req, res) => {
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "old_js_vainilla","index.html"));
});

// Iniciar el servidor
app.listen(port, () => {
  logMensaje(`Servidor escuchando en el puerto ${port}`);
});
