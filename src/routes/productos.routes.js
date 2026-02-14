const express = require("express");
const router = express.Router();

const { query } = require("../db");

/***********************************************************************
 * RUTA 1: GET /api/productos
 ***********************************************************************/
router.get("/", async (req, res) => {
  try {
    const result = await query(
      `
      SELECT
        id          AS "id",
        nombre      AS "nombre",
        categoria   AS "categoria",
        descripcion AS "descripcion",
        precio      AS "precio",
        stock       AS "stock"
      FROM productos
      ORDER BY categoria, nombre
      `
    );

    res.json(result.rows);
  } catch (e) {
    res.status(500).json({
      error: "Error listando productos",
      details: e.message,
    });
  }
});

/***********************************************************************
 * RUTA 2: GET /api/productos/categorias
 ***********************************************************************/
router.get("/categorias", async (req, res) => {
  try {
    const result = await query(
      `
      SELECT DISTINCT categoria AS "categoria"
      FROM productos
      ORDER BY categoria
      `
    );

    res.json(result.rows.map((r) => r.categoria));
  } catch (e) {
    res.status(500).json({
      error: "Error listando categorías",
      details: e.message,
    });
  }
});

/***********************************************************************
 * RUTA 3: GET /api/productos/categoria/:categoria
 ***********************************************************************/
router.get("/categoria/:categoria", async (req, res) => {
  try {
    const categoria = req.params.categoria;

    const result = await query(
      `
      SELECT
        id          AS "id",
        nombre      AS "nombre",
        categoria   AS "categoria",
        descripcion AS "descripcion",
        precio      AS "precio",
        stock       AS "stock"
      FROM productos
      WHERE categoria = $1
      ORDER BY nombre
      `,
      [categoria]
    );

    res.json(result.rows);
  } catch (e) {
    res.status(500).json({
      error: "Error filtrando por categoría",
      details: e.message,
    });
  }
});

module.exports = router;
