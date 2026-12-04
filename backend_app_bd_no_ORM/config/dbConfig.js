// config/dbConfig.js
const mysql = require('mysql2');
const { logMensaje, logError } = require('../utils/logger');

const dbConfig = {
    host: 'localhost',
    user: 'root',
    password: 'test',
    database: 'empresa',
};

const db = mysql.createConnection(dbConfig);

db.connect(err => {
    if (err) {
        logError('Error al conectar a la base de datos:', err);
    } else {
        logMensaje('Conexión exitosa a la base de datos');
    }
});

module.exports = db;
