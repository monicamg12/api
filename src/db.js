const { Pool } = require("pg");

// Pool = “piscina” de conexiones (mejor que abrir/cerrar 1 conexión cada vez)
const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

// Función de ayuda para ejecutar consultas con parámetros
async function query(text, params) {
  return pool.query(text, params);
}

module.exports = { query, pool };
