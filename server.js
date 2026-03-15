import dotenv from "dotenv"
dotenv.config()

import express from "express"
import cors from "cors"
import { poolConfig } from "./dbConfig.js"
import { poolConnection } from "./dbConnectionString.js"

const app = express()
const PORT = 3000

// Middlewares
app.use(cors())
app.use(express.json())
app.use(express.static("public"))

//funcion para inicializar tablas
async function inicializarTabla(pool, createQuery, insertQuery, selectQuery) {
  await pool.query(createQuery)
  const registros = await pool.query(selectQuery)
  if (registros.rows.length === 0) {
    await pool.query(insertQuery)
  }
}

 //enpoint finanzas
app.get("/finanzas", async (req, res) => {
  try {
    await inicializarTabla(
      poolConfig,
      `CREATE TABLE IF NOT EXISTS finanzas_personales(
        id SERIAL PRIMARY KEY,
        descripcion VARCHAR(100),
        monto INT
      )`,

      `INSERT INTO finanzas_personales(descripcion,monto)
       VALUES
       ('Sueldo',1500000),
       ('Arriendo',-500000),
       ('Supermercado',-200000)`,

      `SELECT * FROM finanzas_personales`
    )
    const result = await poolConfig.query(
      "SELECT * FROM finanzas_personales"
    )
    res.status(200).json(result.rows)
  } catch (error) {
    res.status(500).json({
      error: "Error obteniendo finanzas",
      detalle: error.message
    })
  }
})
 //enpoint clientes
app.get("/clientes", async (req, res) => {
  try {
    await inicializarTabla(
      poolConnection,
      `CREATE TABLE IF NOT EXISTS clientes(
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100),
        email VARCHAR(100)
      )`,
      `INSERT INTO clientes(nombre,email)
       VALUES
       ('Juan Perez','juan@email.com'),
       ('Maria Lopez','maria@email.com'),
       ('Pedro Diaz','pedro@email.com')`,

      `SELECT * FROM clientes`
    )
    const result = await poolConnection.query(
      "SELECT * FROM clientes"
    )
    res.status(200).json(result.rows)
  } catch (error) {
    res.status(500).json({
      error: "Error obteniendo clientes",
      detalle: error.message
    })
  }
})

//inicia server
const server = app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})

// cierre de pools
async function cerrarServidor() {
  console.log("\nCerrando servidor...")
  try {
    await poolConfig.end()
    console.log("PoolConfig cerrado")

    await poolConnection.end()
    console.log("PoolConnection cerrado")

    server.close(() => {
      console.log("Servidor HTTP cerrado")
      process.exit(0)
    })

  } catch (error) {
    console.error("Error cerrando conexiones:", error)
    process.exit(1)
  }
}
// señales de cierre
process.on("SIGINT", cerrarServidor)
process.on("SIGTERM", cerrarServidor)