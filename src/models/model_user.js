//ctrl barra espaciadora para ver lo que te da para desestructurar
import { pool } from "../config/pgConnect.js"
//para traer la query
import { userQueries } from "../bbdd/consultas.js"



export const userModel = {
    //funcion asincrona con la desestructuración del objeto
    async createUser({ nombre, email, password }) {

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

    async buscarPorEmail() {

        try {

            const query = userQueries.getUserByEmail
            const resp = await pool.query(query, [email])
            return resp

        } catch (error) {
            throw error

        }

    },

    async buscarPorId() {

    }
}


