import { pool } from "../config/pgConnect.js";
import { deleteServicio, getAllServicios, getServiciosId, postCreateAServicio, putActualizarServicio } from "../controllers/controlersServicios.js";
import { deleteProducto, getAllSProductos, getProductoId, postCreateProducto, putActualizarProducto } from "../controllers/controllersProductos.js";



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
    putActualizarServicio: `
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
    putActualizarProducto: `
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