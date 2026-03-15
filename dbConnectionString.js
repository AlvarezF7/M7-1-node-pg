//conexion al servidor por connection string
 
import dotenv from "dotenv"
dotenv.config()  //  cargar .env antes de usar las variables

import pkg from "pg"
const { Pool } = pkg

export const poolConnection = new Pool({
  connectionString: process.env.DATABASE_URL
})

//Manejo error global
poolConnection.on("error", (err) => {
  console.error("Error inesperado en poolConnection:", err);
});

console.log("PoolConnection listo:", process.env.DATABASE_URL);