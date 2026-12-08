//conjunto de conexiones disponibles para que el resto del proyecto pueda ejecutar consultas en PostgreSQL
import { Pool } from "pg";

/**
 * Pool de conexiones reutilizables a PostgreSQL.
 * Los parámetros de conexión se obtienen de las variables de entorno definidas en `.env`.
 *
 * @constant
 * @type {import('pg').Pool}
 */
export const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE 
});

//realiza prueba automatica de conexion 
//curret: confirmar sitio de conexion 
//pool.query = recibe propiedad query y los valores(opcional)
pool.query("SELECT current_database(), current_schema()")
    .then(resp => console.log("BASE DE DATOS:", resp.rows))
    .catch(error => console.log(error.message))
