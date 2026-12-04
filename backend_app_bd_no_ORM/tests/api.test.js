const { test, after } = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const express = require("express");

let consultas = [];
let filasAfectadas = 1;
let falloConsulta = false;
const db = {
  promise() {
    return {
      async query(sql, valores) {
        consultas.push({ sql, valores });
        if (falloConsulta) throw new Error("Error de prueba");
        if (sql.startsWith("SELECT")) return [[]];
        return [{ affectedRows: filasAfectadas, insertId: 7 }];
      },
    };
  },
};

const dbPath = require.resolve("../config/dbConfig");
require.cache[dbPath] = { id: dbPath, filename: dbPath, loaded: true, exports: db };

let servidor;
const listenOriginal = express.application.listen;
const puertoOriginal = process.env.PORT;
express.application.listen = function (...args) {
  servidor = listenOriginal.apply(this, args);
  return servidor;
};
process.env.PORT = "0";
require("../index");
express.application.listen = listenOriginal;
if (puertoOriginal === undefined) delete process.env.PORT;
else process.env.PORT = puertoOriginal;

const listo = once(servidor, "listening");
after(() => new Promise((resolve, reject) => {
  servidor.close((err) => err ? reject(err) : resolve());
}));

async function peticion(ruta, metodo = "GET", cuerpo) {
  await listo;
  const opciones = { method: metodo };
  if (cuerpo !== undefined) {
    opciones.headers = { "Content-Type": "application/json" };
    opciones.body = JSON.stringify(cuerpo);
  }
  return fetch(`http://127.0.0.1:${servidor.address().port}${ruta}`, opciones);
}

test("PUT de tipos usa el ID de la URL, no el del cuerpo", async () => {
  consultas = [];
  filasAfectadas = 1;
  const respuesta = await peticion("/api/tipos/1", "PUT", {
    idtipo: 2, tipo: "CABLE", descripcion: "Cables",
  });
  assert.equal(respuesta.status, 204);
  assert.equal(await respuesta.text(), "");
  assert.deepEqual(consultas[0].valores, ["CABLE", "Cables", "1"]);
});

test("los datos inválidos se rechazan antes de consultar la base de datos", async () => {
  const componente = { nombre: "Cable", descripcion: "Red", precio: 12.5, idtipo: 1 };
  const casos = [
    ["/api/tipos/0", "GET"],
    ["/api/tipos/2147483648", "DELETE"],
    ["/api/componentes/abc", "GET"],
    ["/api/componentes/-1", "DELETE"],
    ["/api/componentes/abc", "PUT", componente],
    ["/api/componentes/1", "PUT", { ...componente, precio: -1 }],
    ["/api/tipos", "POST", { tipo: "", descripcion: "Ejemplo" }],
    ["/api/tipos/1", "PUT", { tipo: "x", descripcion: 3 }],
    ["/api/tipos", "POST", { tipo: "x".repeat(21), descripcion: "Ejemplo" }],
    ["/api/componentes", "POST", { ...componente, nombre: " " }],
    ["/api/componentes", "POST", { ...componente, precio: -1 }],
    ["/api/componentes", "POST", { ...componente, precio: "12" }],
    ["/api/componentes", "POST", { ...componente, precio: 1.234 }],
    ["/api/componentes", "POST", { ...componente, precio: 1.00000000001 }],
    ["/api/componentes", "POST", { ...componente, precio: 1000000 }],
    ["/api/componentes", "POST", { ...componente, idtipo: 0 }],
    ["/api/componentes", "POST"],
  ];
  consultas = [];
  for (const [ruta, metodo, cuerpo] of casos) {
    const respuesta = await peticion(ruta, metodo, cuerpo);
    assert.equal(respuesta.status, 400, `${metodo} ${ruta}: ${JSON.stringify(cuerpo)}`);
    const datos = await respuesta.json();
    assert.equal(datos.ok, false);
    assert.equal(datos.datos, null);
    assert.equal(typeof datos.mensaje, "string");
  }
  assert.equal(consultas.length, 0);
});

test("los datos válidos llegan a la base de datos", async () => {
  consultas = [];
  const respuesta = await peticion("/api/componentes", "POST", {
    nombre: "Cable", descripcion: "Red", precio: 999999.99, idtipo: 1,
  });
  assert.equal(respuesta.status, 201);
  assert.equal((await respuesta.json()).datos.insertId, 7);
  assert.equal(consultas.length, 1);
});

test("la actualización de componentes pendiente responde sin consultar la base de datos", async () => {
  consultas = [];
  const respuesta = await peticion("/api/componentes/1", "PUT", {
    nombre: "Cable", descripcion: "Red", precio: 12.5, idtipo: 1,
  });
  assert.equal(respuesta.status, 501);
  assert.equal((await respuesta.json()).ok, false);
  assert.equal(consultas.length, 0);
});

test("el borrado de componentes distingue entre encontrado, ausente y error", async () => {
  filasAfectadas = 1;
  let respuesta = await peticion("/api/componentes/1", "DELETE");
  assert.equal(respuesta.status, 204);
  assert.equal(await respuesta.text(), "");

  filasAfectadas = 0;
  respuesta = await peticion("/api/componentes/1", "DELETE");
  assert.equal(respuesta.status, 404);
  assert.deepEqual(await respuesta.json(), {
    ok: false, datos: null, mensaje: "Componente no encontrado: 1",
  });

  falloConsulta = true;
  try {
    respuesta = await peticion("/api/componentes/1", "DELETE");
    assert.equal(respuesta.status, 500);
    assert.deepEqual(await respuesta.json(), {
      ok: false, datos: null, mensaje: "Error interno del servidor",
    });
  } finally {
    falloConsulta = false;
  }
});

test("el borrado de tipos responde 204 sin cuerpo", async () => {
  filasAfectadas = 1;
  const respuesta = await peticion("/api/tipos/1", "DELETE");
  assert.equal(respuesta.status, 204);
  assert.equal(await respuesta.text(), "");
});

test("las rutas API inexistentes devuelven 404 JSON y la página sigue disponible", async () => {
  for (const metodo of ["GET", "POST"]) {
    const respuesta = await peticion("/api/no-existe", metodo);
    assert.equal(respuesta.status, 404);
    assert.match(respuesta.headers.get("content-type"), /application\/json/);
    assert.deepEqual(await respuesta.json(), {
      ok: false, datos: null, mensaje: "Ruta API no encontrada",
    });
  }
  const pagina = await peticion("/");
  assert.equal(pagina.status, 200);
  assert.match(pagina.headers.get("content-type"), /text\/html/);
});
