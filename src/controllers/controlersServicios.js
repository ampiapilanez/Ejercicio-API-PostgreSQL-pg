import {servicioModel} from "../models/model_services.js"


//Controlador asíncrono que obtiene todos los servicios y los devuelve en formato JSON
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
//Controlador asíncrono que obtiene los servicio con un id especifico y los devuelve en formato JSON
export const getServiciosId = async (req, res) => {
    
    try {
        //llamada  a la base de datos 
        //buscar id 
        //ver si existe 

        res.json({
            ok: true,
            msg: 'Servicio con id especifico'
        })
    } catch (error) {
        res.status(500).json({
            ok: false,
            msg: "Error del servidor"
        })
    };
};  
//Controlador asíncrono que elimina servicios y los devuelve en formato JSON 
export const deleteServicio = async (req, res) => {
    try {
        res.json({
            ok: true,
            msg: "Servicio eliminado"
    })   
    } catch (error) {
        res.status(500).json ({
            ok: false,
            msg: "Error del servidor"
        })
        
    }
}
//Controlador asíncrono que actualiza servicios y los devuelve en formato JSON
export const putActualizarServicio = async (req, res) => {
    try {
        res.json({
            ok: true, 
            msg: "Servicio actualizado"
        })
    } catch (error) {
        res.status(500).json({
            ok: false, 
            msg: "Error del servidor"
        })   
    }
}
//Controlador asíncrono que crea los servicios y los devuelve en formato JSON
export const postCreateAServicio = async (req, res) => {
    try {
        const { nombre, descripcion } = req.body

        const nuevoServicio = await servicioModel.create({
            nombre,
            descripcion
        })
        res.status(201).json({
            ok: true, 
            msg: "Servicio creado",
            data: nuevoServicio.rows
        })
    } catch (error) {
         console.log(error)
        res.status(500).json({
            ok: false, 
            msg: "Error del servidor"
        })   
    }
}

    //cuando se haga la llamada a la base de datos un query que cree un nuevo servicio en la base de datos 
    //{id servivio, nombre, descripcion}
    //esos datos entran como un requerimiento para almacenarse en la base de datos. En tran desde el front con un formulario. 
    //en el atributo action el enpoint de a donde se envia  