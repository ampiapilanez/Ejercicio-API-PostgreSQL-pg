//Importar la libreria
import express from 'express';
import {check ,param,validationResult} from "express-validator"
import { deleteServicio, getAllServicios, getServiciosId, postCreateAServicio, putActualizarServicio } from '../controllers/controlersServicios.js';
import {validateImputs} from "../middlewares/validateImputs.js"

//se importa el expresss para su uso 

//Crea una instancia del enrutador de Express para gestionar las rutas de servicion
const routerServicios = express.Router();

// Define una ruta GET en '/servicios' que ejecuta la función controladora 
//trae todos los servicios de la base de datos 
routerServicios.get('/servicios',
     getAllServicios);

//trae el servicio con el ID espeficico de la base de datos 
routerServicios.get('/servicios/:id'
    [
        //isInt : numero entero 
        //numero mayor a 1 
        //buscarf en un lugar especifico
    param('id').isInt({min:1}).withMessage('dato incorrecto')
    ]
    ,getServiciosId);

//elimina un servicio de la base de datos 
routerServicios.delete('/servicios'
    [
    param('id').isInt({min:1}).withMessage('dato incorrecto')
    ]
    , deleteServicio );

//actualiza un servicio de la base de datos
routerServicios.put('/servicios'
    [
    //validar nombre, descripcion, id (actualizar)
    check('nombre').trim().notEmpty().withMessage('El nombre es obligatorio'),
    check('descripcion').trim().notEmpty().withMessage('La descripcion es obligatorio'),
    param('id').trim().notEmpty().withMessage('Los datos no son correctos'),
    //recoger todos los errores 
    validateImputs
    ]
    ,putActualizarServicio );

//Crea un servicio de la base de datos
routerServicios.post('/servicios'
    [
    //validar nombre, descripcion 
    check('nombre').not().isEmpty().withMessage('El nombre es obligatorio'),
    check('descripcion').not().isEmpty().withMessage('La descripcion es obligatorio'),
    //recoger todos los errores 
    validateImputs
    ]
    , postCreateAServicio);


//lo que hay que exponer
export default routerServicios;