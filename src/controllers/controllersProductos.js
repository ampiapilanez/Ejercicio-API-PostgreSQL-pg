import {productosModels} from "../models/model_productos.js"

/**
 * Obtiene todos los productos registrados y los devuelve en formato JSON.
 *
 * @async
 * @param {import('express').Request} req - Petición HTTP entrante.
 * @param {import('express').Response} res - Respuesta HTTP con el listado de productos.
 * @returns {Promise<void>} Responde con estado 200 y el arreglo de productos, o 500 si falla la consulta.
 */
export const getAllSProductos = async (req, res) => {


    
    try {
        //llamada a la bbdd
        const productos = await productosModels.findAll()
 
        res.status(200).json({
            ok: true,
            msg: "Productos obtenidos correctamente",
            data: productos.rows
        })
    } catch (error) {
        
        //Si falla la petición o la base de datos, captura el error y responde con código 500 (Error interno del servidor)
        res.status(500).json({
        
            ok: false,  
            msg: "Error el encontrar el productos"
            //data
        })
    };
};

/**
 * Obtiene un producto por su identificador.
 *
 * @async
 * @param {import('express').Request} req - Petición HTTP; el id se lee de `req.params.id`.
 * @param {import('express').Response} res - Respuesta HTTP con el producto encontrado.
 * @returns {Promise<void>} Responde con estado 200 y el producto, 404 si no existe o 500 si falla la consulta.
 */
export const getProductoId = async (req, res) => {
    
    try {
        //Recibir id .. req.params.id.
         const id  = req.params.id;
        //Llamar modelo 
        const productos = await productosModels.findByPk(id)
        //Compruebar si existe 
          if (productos.rows.length === 0) {
            return res.status(404).json({
                ok: false,
                msg: "Producto no encontrado"
            });
        }

        //Si existe, devuelvolver datos     
        res.status(200).json({
            ok: true,
            msg: 'Producto obtenido',
            data: productos.rows[0]
        })

    //Si no existe, error 404
    } catch (error) {
        res.status(500).json({
            ok: false,
            msg: "Error del servidor"
        })
    };
};  

/**
 * Elimina un producto por su identificador.
 *
 * @async
 * @param {import('express').Request} req - Petición HTTP; el id se lee de `req.params.id`.
 * @param {import('express').Response} res - Respuesta HTTP con el producto eliminado.
 * @returns {Promise<void>} Responde con estado 200 y el producto eliminado, 404 si no existe o 500 si falla la operación.
 */
export const deleteProducto = async (req, res) => {
    try {
        //Recibir id .. req.params.id.
         const id  = req.params.id;
        //Llamar modelo 
        const productos = await productosModels.delete(id)
        //Compruebar si existe 
        
        if (productos.rows.length === 0) {
            return res.status(404).json({
                ok: false,
                msg: "Producto no encontrado"
            });
        }

        //Si existe, devuelvolver datos     
        res.status(200).json({
            ok: true,
            msg: 'Producto eliminado',
            data: productos.rows[0]
        })   
    } catch (error) {
        res.status(500).json ({
            ok: false,
            msg: "Error del servidor"
        })
        
    }
};

/**
 * Actualiza el nombre y la descripción de un producto existente.
 *
 * @async
 * @param {import('express').Request} req - Petición HTTP; el id se lee de `req.params.id` y los datos de `req.body`.
 * @param {import('express').Response} res - Respuesta HTTP con el producto actualizado.
 * @returns {Promise<void>} Responde con estado 200 y el producto actualizado, 404 si no existe o 500 si falla la operación.
 */
export const updateProducto = async (req, res) => {
    try {
        //Recibir id .. req.params.id.
        const id = req.params.id;
        //recibir datos requeridos 
        const { nombre, descripcion } = req.body;
        //Llamar modelo 
        const productos = await productosModels.update({
                nombre,
                descripcion,
                id
        });
        
        //Compruebar si existe 
          if (productos.rows.length === 0) {
            return res.status(404).json({
                ok: false,
                msg: "Producto no encontrado"
            });
        }

        //Si existe, devuelvolver datos     
        res.status(200).json({
            ok: true,
            msg: 'Producto actualizado',
            data: productos.rows[0]
        }) 
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false, 
            msg: "Error del servidor"
        })   
    }
};

/**
 * Crea un nuevo producto con los datos recibidos.
 *
 * @async
 * @param {import('express').Request} req - Petición HTTP; `nombre` y `descripcion` se leen de `req.body`.
 * @param {import('express').Response} res - Respuesta HTTP con el producto creado.
 * @returns {Promise<void>} Responde con estado 200 y el producto creado, o 500 si falla la creación.
 */
export const postCreateProducto = async (req, res) => {
    try {
        // Recibir los datos
        const { nombre, descripcion } = req.body;

        // Crear el servicio
        const nuevoProducto = await productosModels.create({
            nombre,
            descripcion
        });

        // Devolver el servicio creado
        res.json({
            ok: true,
            msg: "Producto creado correctamente",
            data: nuevoProducto.rows[0]
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: "Error del servidor"
        });
    }
};
   
