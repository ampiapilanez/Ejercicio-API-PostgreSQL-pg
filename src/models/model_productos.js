//ctrl barra espaciadora para ver lo que te da para desestructurar
import { pool } from "../config/pgConnect.js"
//para traer la query
import {productosQueries} from "../bbdd/consultas.js"


export const productosModels = {
    /**
     * Recupera todos los productos almacenados en la base de datos.
     *
     * @async
     * @returns {Promise<import('pg').QueryResult>} Resultado de la consulta con las filas de productos.
     * @throws {Error} Si la consulta a PostgreSQL falla.
     */
    async findAll() {
        try {
            const query = productosQueries.getAllSProductos
            const resp = await pool.query(query)
            return resp

        } catch (error) {
            throw error
        }
    },
    /**
     * Recupera un producto por su identificador.
     *
     * @async
     * @param {string|number} id - Identificador del producto.
     * @returns {Promise<import('pg').QueryResult>} Resultado de la consulta con el producto encontrado.
     * @throws {Error} Si la consulta a PostgreSQL falla.
     */
    async findByPk(id) {
        try {
            const query =  productosQueries.getProductoId
            const resp = await pool.query(query, [id])
            return resp

        } catch (error) {
            throw error
        }
    },
    /**
     * Inserta un nuevo producto en la base de datos.
     *
     * @async
     * @param {string} nombre - Nombre del producto.
     * @param {string} descripcion - Descripción del producto.
     * @returns {Promise<import('pg').QueryResult>} Resultado con la fila del producto creado.
     * @throws {Error} Si la inserción en PostgreSQL falla.
     */
    async create({ nombre, descripcion }) {
        try {
            const query = productosQueries.postCreateProducto

            const resp = await pool.query(query, [nombre, descripcion]);
            return resp

        } catch (error) {
            console.log("ERROR EN CREATE:", error);
            throw error
        }
    },
    /**
     * Elimina un producto por su identificador.
     *
     * @async
     * @param {string|number} id - Identificador del producto a eliminar.
     * @returns {Promise<import('pg').QueryResult>} Resultado con la fila del producto eliminado.
     * @throws {Error} Si la operación en PostgreSQL falla.
     */
    async delete(id) {
        try {
            const query = productosQueries.deleteProducto
            const resp = await pool.query(query, [id])
            return resp
        } catch (error) {
            throw error
        }
    },

    /**
     * Actualiza el nombre y la descripción de un producto existente.
     *
     * @async
     * @param {string} nombre - Nuevo nombre del producto.
     * @param {string} descripcion - Nueva descripción del producto.
     * @param {string|number} id - Identificador del producto a actualizar.
     * @returns {Promise<import('pg').QueryResult>} Resultado con la fila del producto actualizado.
     * @throws {Error} Si la actualización en PostgreSQL falla.
     */
    async update({ nombre, descripcion, id }) {
        try {
            const query = productosQueries.updateProducto
            const resp = await pool.query(query, [nombre, descripcion, id])
            return resp
        } catch (error) {
            throw error
        }
    }
}
