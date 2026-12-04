function idValido(id) {
  if (typeof id !== "number" && (typeof id !== "string" || !/^\d+$/.test(id))) {
    return false;
  }
  const numero = Number(id);
  return Number.isInteger(numero) && numero > 0 && numero <= 2147483647;
}

function textoValido(texto, longitudMaxima) {
  return typeof texto === "string" &&
    texto.trim().length > 0 &&
    Array.from(texto).length <= longitudMaxima;
}

function validarTipo(tipo) {
  if (!tipo || typeof tipo !== "object" || Array.isArray(tipo)) {
    return "El cuerpo debe contener un tipo";
  }
  if (!textoValido(tipo.tipo, 20)) {
    return "El tipo es obligatorio y debe tener como máximo 20 caracteres";
  }
  if (!textoValido(tipo.descripcion, 150)) {
    return "La descripción es obligatoria y debe tener como máximo 150 caracteres";
  }
  return null;
}

function validarComponente(componente) {
  if (!componente || typeof componente !== "object" || Array.isArray(componente)) {
    return "El cuerpo debe contener un componente";
  }
  if (!textoValido(componente.nombre, 25)) {
    return "El nombre es obligatorio y debe tener como máximo 25 caracteres";
  }
  if (!textoValido(componente.descripcion, 200)) {
    return "La descripción es obligatoria y debe tener como máximo 200 caracteres";
  }
  const precio = componente.precio;
  if (typeof precio !== "number" || !Number.isFinite(precio) ||
      precio < 0 || precio > 999999.99 ||
      !/^\d+(?:\.\d{1,2})?$/.test(String(precio))) {
    return "El precio debe ser un número entre 0 y 999999.99 con hasta dos decimales";
  }
  if (!idValido(componente.idtipo)) {
    return "El idtipo debe ser un identificador entero positivo";
  }
  return null;
}

module.exports = { idValido, validarTipo, validarComponente };
