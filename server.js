// 🔥 1. Cargar variables de entorno
require('dotenv').config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// 🔥 2. Middlewares
app.use(cors());
app.use(express.json());

// 🔥 3. POOL DE CONEXIONES (CLAVE PARA PRODUCCIÓN)
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ssl: {
    rejectUnauthorized: false
  }
}).promise(); // 👈 usamos promise para async/await

// 🔥 4. RUTA PRINCIPAL
app.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM tbl_curso");

    res.json({
      success: true,
      total: rows.length,
      data: rows,
      timestamp: new Date()
    });

  } catch (error) {
    console.error("ERROR EN BD:", error);

    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// 🔥 5. RUTA DE PRUEBA (opcional pero recomendable)
app.get("/test", (req, res) => {
  res.send("API funcionando correctamente 🚀");
});

// 🔥 6. PUERTO (IMPORTANTE PARA RENDER)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor corriendo en puerto " + PORT);
});