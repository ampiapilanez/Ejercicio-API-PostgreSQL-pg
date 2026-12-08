//ctrl barra espaciadora para ver lo que te da para desestructurar
import { pool } from "../config/pgConnect.js"
//para traer la query
import { serviciosQueries} from "../bbdd/consultas.js"


export const servicioModel = {
    /**
     * Recupera todos los servicios almacenados en la base de datos.
     *
     * @async
     * @returns {Promise<import('pg').QueryResult>} Resultado de la consulta con las filas de servicios.
     * @throws {Error} Si la consulta a PostgreSQL falla.
     */
    async findAll() {
        try {
            const query = serviciosQueries.getAllServicios
            const resp = await pool.query(query)
            return resp

        } catch (error) {
            throw error
        }
    },
    /**
     * Recupera un servicio por su identificador.
     *
     * @async
     * @param {string|number} id - Identificador del servicio.
     * @returns {Promise<import('pg').QueryResult>} Resultado de la consulta con el servicio encontrado.
     * @throws {Error} Si la consulta a PostgreSQL falla.
     */
    async findByPk(id) {
        try {
            const query = serviciosQueries.getServiciosId
            const resp = await pool.query(query, [id])
            return resp

        } catch (error) {
            throw error
        }
    },
    /**
     * Inserta un nuevo servicio en la base de datos.
     *
     * @async
     * @param {string} nombre - Nombre del servicio.
     * @param {string} descripcion - Descripción del servicio.
     * @returns {Promise<import('pg').QueryResult>} Resultado con la fila del servicio creado.
     * @throws {Error} Si la inserción en PostgreSQL falla.
     */
    async create({ nombre, descripcion }) {
        try {
            const query = serviciosQueries.postCreateAServicio

              console.log("CONSULTA SQL:", query);
        console.log("DATOS:", nombre, descripcion);

            const resp = await pool.query(query, [nombre, descripcion]);
            return resp

        } catch (error) {
            console.log("ERROR EN CREATE:", error);
            throw error
        }
    },
    /**
     * Elimina un servicio por su identificador.
     *
     * @async
     * @param {string|number} id - Identificador del servicio a eliminar.
     * @returns {Promise<import('pg').QueryResult>} Resultado con la fila del servicio eliminado.
     * @throws {Error} Si la operación en PostgreSQL falla.
     */
    async delete(id) {
        try {
            const query = serviciosQueries.deleteServicio
            const resp = await pool.query(query, [id])
            return resp
        } catch (error) {
            throw error
        }
    },

    /**
     * Actualiza el nombre y la descripción de un servicio existente.
     *
     * @async
     * @param {string} nombre - Nuevo nombre del servicio.
     * @param {string} descripcion - Nueva descripción del servicio.
     * @param {string|number} id - Identificador del servicio a actualizar.
     * @returns {Promise<import('pg').QueryResult>} Resultado con la fila del servicio actualizado.
     * @throws {Error} Si la actualización en PostgreSQL falla.
     */
    async update({ nombre, descripcion, id }) {
        try {
            const query = serviciosQueries.updateServicio
            const resp = await pool.query(query, [nombre, descripcion, id])
            return resp
        } catch (error) {
            throw error
        }
    }
}
