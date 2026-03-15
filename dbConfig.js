
import dotenv from "dotenv"
dotenv.config()   // carga las variables .env antes de usar Pool

import pkg from "pg"
const {Pool} = pkg

export const poolConfig = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
})

//manejo error  global
poolConfig.on("error", (err) => {
  console.error("Error inesperado en poolConfig", err)
})
console.log("PoolConfig listo:", process.env.DB_NAME);