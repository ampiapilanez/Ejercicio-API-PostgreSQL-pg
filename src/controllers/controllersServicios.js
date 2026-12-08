import {servicioModel} from "../models/model_services.js"


/**
 * Obtiene todos los servicios registrados y los devuelve en formato JSON.
 *
 * @async
 * @param {import('express').Request} req - Petición HTTP entrante.
 * @param {import('express').Response} res - Respuesta HTTP con el listado de servicios.
 * @returns {Promise<void>} Responde con estado 200 y el arreglo de servicios, o 500 si falla la consulta.
 */
export const getAllServicios = async (req, res) => {
    
    try {
        //llamada a la bbdd
        const servicios = await servicioModel.findAll()
 
        res.status(200).json({
            ok: true,
            msg: "Servicios obtenidos correctamente",
            data: servicios.rows
        })
    } catch (error) {
        
        //Si falla la petición o la base de datos, captura el error y responde con código 500 (Error interno del servidor)
        res.status(500).json({
        
            ok: false,  
            msg: "Error del servidor"
            //data
        })
    };
};

/**
 * Obtiene un servicio por su identificador.
 *
 * @async
 * @param {import('express').Request} req - Petición HTTP; el id se lee de `req.params.id`.
 * @param {import('express').Response} res - Respuesta HTTP con el servicio encontrado.
 * @returns {Promise<void>} Responde con estado 200 y el servicio, 404 si no existe o 500 si falla la consulta.
 */
export const getServiciosId = async (req, res) => {
    
    try {
        //Recibir id .. req.params.id.
         const id  = req.params.id;
        //Llamar modelo 
        const servicios = await servicioModel.findByPk(id)
        //Compruebar si existe 
          if (servicios.rows.length === 0) {
            return res.status(404).json({
                ok: false,
                msg: "Servicio no encontrado"
            });
        }

        //Si existe, devuelvolver datos     
        res.status(200).json({
            ok: true,
            msg: 'Servicio obtenido',
            data: servicios.rows[0]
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
 * Elimina un servicio por su identificador.
 *
 * @async
 * @param {import('express').Request} req - Petición HTTP; el id se lee de `req.params.id`.
 * @param {import('express').Response} res - Respuesta HTTP con el servicio eliminado.
 * @returns {Promise<void>} Responde con estado 200 y el servicio eliminado, 404 si no existe o 500 si falla la operación.
 */
export const deleteServicio = async (req, res) => {
    try {
        //Recibir id .. req.params.id.
         const id  = req.params.id;
        //Llamar modelo 
        const servicios = await servicioModel.delete(id)
        //Compruebar si existe 
        
        if (servicios.rows.length === 0) {
            return res.status(404).json({
                ok: false,
                msg: "Servicio no encontrado"
            });
        }

        //Si existe, devuelvolver datos     
        res.status(200).json({
            ok: true,
            msg: 'Servicio eliminado',
            data: servicios.rows[0]
        })   
    } catch (error) {
        res.status(500).json ({
            ok: false,
            msg: "Error del servidor"
        })
        
    }
};

/**
 * Actualiza el nombre y la descripción de un servicio existente.
 *
 * @async
 * @param {import('express').Request} req - Petición HTTP; el id se lee de `req.params.id` y los datos de `req.body`.
 * @param {import('express').Response} res - Respuesta HTTP con el servicio actualizado.
 * @returns {Promise<void>} Responde con estado 200 y el servicio actualizado, 404 si no existe o 500 si falla la operación.
 */
export const updateServicio = async (req, res) => {
    try {
        //Recibir id .. req.params.id.
        const id = req.params.id;
        //recibir datos requeridos 
        const { nombre, descripcion } = req.body;
        //Llamar modelo 
        const servicios = await servicioModel.update({
            nombre,
            descripcion,
            id
        });
        
        //Compruebar si existe 
          if (servicios.rows.length === 0) {
            return res.status(404).json({
                ok: false,
                msg: "Servicio no encontrado"
            });
        }

        //Si existe, devuelvolver datos     
        res.status(200).json({
            ok: true,
            msg: 'Servicio actualizado',
            data: servicios.rows[0]
        }) 
    } catch (error) {
        res.status(500).json({
            ok: false, 
            msg: "Error del servidor"
        })   
    }
};

/**
 * Crea un nuevo servicio con los datos recibidos.
 *
 * @async
 * @param {import('express').Request} req - Petición HTTP; `nombre` y `descripcion` se leen de `req.body`.
 * @param {import('express').Response} res - Respuesta HTTP con el servicio creado.
 * @returns {Promise<void>} Responde con estado 200 y el servicio creado, o 500 si falla la creación.
 */
export const postCreateAServicio = async (req, res) => {
    try {
        // Recibir los datos
        const { nombre, descripcion } = req.body;

        // Crear el servicio
        const nuevoServicio = await servicioModel.create({
            nombre,
            descripcion
        });

        // Devolver el servicio creado
        res.json({
            ok: true,
            msg: "Servicio creado correctamente",
            data: nuevoServicio.rows[0]
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: "Error del servidor"
        });
    }
};
    //cuando se haga la llamada a la base de datos un query que cree un nuevo servicio en la base de datos 
    //{id servivio, nombre, descripcion}
    //esos datos entran como un requerimiento para almacenarse en la base de datos. En tran desde el front con un formulario. 
    //en el atributo action el enpoint de a donde se envia  
