//Pool: Evitan abrir y cerrar una conexión en cada consulta. Mantienen conexiones abiertas y las asignan a las peticiones según hagan falta.
import { Pool } from "pg";

//instancia pool guardando datos sensibles en .env
export const pool = new Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE 
});

//realiza prueba automatica de conexion 
//curret: confirmar sitio de conexion 
pool.query("SELECT current_database(), current_schema()")
    .then(resp => console.log("BASE DE DATOS:", resp.rows))
    .catch(error => console.log(error.message))