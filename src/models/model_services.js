//ctrl barra espaciadora para ver lo que te da para desestructurar
import { pool } from "../config/pgConnect.js"
//para traer la query
import { serviciosQueries, productosQueries } from "../bbdd/consultas.js"


export const servicioModel = {
    async findAll() {
        try {
            const query = serviciosQueries.getAllServicios
            const resp = await pool.query(query)
            return resp

        } catch (error) {
            throw error
        }
    },
    async findByPk(id) {
        try {
            const query = serviciosQueries.getServiciosId
            const resp = await pool.query(query, [id])
            return resp

        } catch (error) {
            throw error
        }
    },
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
    async delete(id) {
        try {
            const query = serviciosQueries.deleteServicio
            const resp = await pool.query(query, [id])
            return resp
        } catch (error) {
            throw error
        }
    },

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
