/**
 * Consultas SQL parametrizadas para la entidad de servicios.
 *
 * @typedef {Object} ServiciosQueries
 * @property {string} getAllServicios - Selecciona todos los servicios.
 * @property {string} getServiciosId - Selecciona un servicio por su id (`$1`).
 * @property {string} deleteServicio - Elimina un servicio por su id (`$1`) y devuelve la fila eliminada.
 * @property {string} updateServicio - Actualiza `nombre` (`$1`) y `descripcion` (`$2`) de un servicio por id (`$3`).
 * @property {string} postCreateAServicio - Inserta un servicio con `nombre` (`$1`) y `descripcion` (`$2`).
 */

/**
 * Conjunto de consultas SQL para la tabla `servicios`.
 *
 * @constant
 * @type {ServiciosQueries}
 */
export const serviciosQueries = {
    getAllServicios: `
                    SELECT *
                    FROM servicios`,
    getServiciosId: `
                    SELECT *
                    FROM servicios
                    WHERE id = $1`,
    deleteServicio: `
                    DELETE FROM servicios
                    WHERE id = $1
                    RETURNING *
                    `,
    updateServicio: `
                    UPDATE servicios
                    SET nombre = $1, descripcion = $2
                    WHERE id = $3
                    RETURNING *
                    `,
    postCreateAServicio: `
                    INSERT INTO servicios (nombre, descripcion)
                    Values ($1, $2)
                    RETURNING *
                    `
}

/**
 * Consultas SQL parametrizadas para la entidad de productos.
 *
 * @typedef {Object} ProductosQueries
 * @property {string} getAllSProductos - Selecciona todos los productos.
 * @property {string} getProductoId - Selecciona un producto por su id (`$1`).
 * @property {string} deleteProducto - Elimina un producto por su id (`$1`) y devuelve la fila eliminada.
 * @property {string} updateProducto - Actualiza `nombre` (`$1`) y `descripcion` (`$2`) de un producto por id (`$3`).
 * @property {string} postCreateProducto - Inserta un producto con `nombre` (`$1`) y `descripcion` (`$2`).
 */

/**
 * Conjunto de consultas SQL para la tabla `producto`.
 *
 * @constant
 * @type {ProductosQueries}
 */
export const productosQueries = {
    getAllSProductos: `
                    SELECT *
                    FROM producto`,
    getProductoId: `
                    SELECT *
                    FROM producto
                    WHERE id = $1`,
    deleteProducto: `
                    DELETE FROM producto
                    WHERE id = $1
                    RETURNING *
                    `,
    updateProducto: `
                    UPDATE producto
                    SET nombre = $1, descripcion = $2
                    WHERE id = $3
                    RETURNING *
                    `,
    postCreateProducto: `
                    INSERT INTO producto (nombre, descripcion)
                    Values ($1, $2)
                    RETURNING *
                    `
}

/**
 * Consultas SQL parametrizadas para la entidad de usuarios.
 *
 * @typedef {Object} UserQueries
 * @property {string} createUser - Inserta un usuario con `nombre` (`$1`), `email` (`$2`) y `password` (`$3`).
 * @property {string} buscarPorEmail - Selecciona un usuario por su `email` (`$1`).
 */

/**
 * Conjunto de consultas SQL para la tabla `usuario`.
 *
 * @constant
 * @type {UserQueries}
 */
export const userQueries = {
    createUser: `
                INSERT INTO usuario (nombre, email, password)
                Values ($1, $2, $3)
                RETURNING *
                `,
    buscarPorEmail: `
                    SELECT *
                    FROM usuario
                    WHERE email = $1
                    `
}
