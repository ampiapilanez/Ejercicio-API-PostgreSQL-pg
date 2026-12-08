
//ctrl barra espaciadora para ver lo que te da para desestructurar
import { pool } from "../config/pgConnect.js"
//para traer la query
import { userQueries } from "../bbdd/consultas.js"



export const userModel = {
    /**
     * Crea un nuevo usuario en la base de datos con la contraseña ya encriptada.
     *
     * @async
     * @param {string} nombre - Nombre del usuario.
     * @param {string} email - Correo electrónico del usuario.
     * @param {string} password - Contraseña encriptada del usuario.
     * @returns {Promise<import('pg').QueryResult>} Resultado con la fila del usuario creado.
     * @throws {Error} Si la inserción en PostgreSQL falla.
     */
    async createNewUser({ nombre, email, password }) {

        try {
            //consulta SQL
            const query = userQueries.createUser

            //ejecuta la cansulta con await xq es async 
            //contiene los valores que se pasan a la consulta
            const resp = await pool.query(query, [nombre, email, password]);

            //almacena
            return resp

        } catch (error) {

            //console.log("ERROR AL BUSCAR USUARIO:", error)
            throw error
        }


    },

    /**
     * Busca un usuario por su correo electrónico.
     *
     * @async
     * @param {string} email - Correo electrónico a buscar.
     * @returns {Promise<import('pg').QueryResult>} Resultado con el usuario encontrado.
     * @throws {Error} Si la consulta a PostgreSQL falla.
     */
    async buscarPorEmail(email) {

        try {

            const query = userQueries.buscarPorEmail;
            const resp = await pool.query(query, [email])
            return resp;

        } catch (error) {
            throw error;

        }

    },

    /**
     * Busca un usuario por su identificador.
     * Implementación pendiente: actualmente no recibe el id ni define la consulta `userQueries.buscarPorId`.
     *
     * @async
     * @returns {Promise<import('pg').QueryResult>} Resultado con el usuario encontrado.
     * @throws {Error} Si la consulta a PostgreSQL falla.
     */
    async buscarPorId() {
         try {
            const query = userQueries.buscarPorId;
            const resp = await pool.query(query, [id])
            return resp;

        } catch (error) {
            throw error;

        }
    }
}

