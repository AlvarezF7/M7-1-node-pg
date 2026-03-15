# M7-1-Proyecto Node + PostgreSQL

## Descripción
Este proyecto implementa un servidor en **Node.js** que se conecta a una base de datos **PostgreSQL** utilizando el paquete `pg`.  
Se practican dos formas de conexión: por configuración y por connection string, con **pool de conexiones**.  
El frontend consume los endpoints y muestra la información en un dashboard simple, con manejo de errores visible.

## Tecnologías utilizadas
- Node.js  
- Express  
- PostgreSQL  
- pg (cliente de PostgreSQL para Node)  
- HTML / CSS / JavaScript  
- npm para gestión de dependencias  


## EndPoints
| Endpoint | Método | Descripción | Datos de ejemplo |
|----------|--------|------------ |----------------|
| `/finanzas` | GET | Devuelve todos los registros de `finanzas_personales`. Crea la tabla si no existe. | Sueldo, Arriendo, Supermercado |
| `/clientes` | GET | Devuelve todos los registros de `clientes`. Crea la tabla si no existe. | Juan Perez, Maria Lopez, Pedro Diaz |


## Funcionalidades
- Conexión a PostgreSQL mediante:
  - **Pool por configuración** (`host`, `port`, `user`, `password`, `database`)  
  - **Pool por connection string** (`postgres://user:pass@host:port/db`
- Manejo de errores:
  - Responde con JSON y código de estado (`200` o `500`).  
  - Mensajes de error detallados si falla la consulta.  
  

## Uso
1. Instalar dependencias bsch npm install
2. Ejecutar Servidor npm start
3. Abrir Navegador http://localhost:3000.
4. Configurar el archivo .env_ejemplo con las credenciales de tu base de datos.


## Autor
Fernanda Álvarez para curso Fullstack Javascript Sence.