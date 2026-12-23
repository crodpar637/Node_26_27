function logMensaje(...mensajes) {
  console.log(`[${new Date().toISOString()}] ${mensajes.join(' ')}`);
}

function logError(...mensajes) {
  console.error(`[${new Date().toISOString()}]`, ...mensajes);
}

function logErrorSQL(err){
  logError('Error de MySQL:');
  logError('Code:', err.code);
  logError('Errno:', err.errno);
  logError('SQL Message:', err.sqlMessage);
  logError('SQL State:', err.sqlState);
}

module.exports = { logMensaje, logError, logErrorSQL };