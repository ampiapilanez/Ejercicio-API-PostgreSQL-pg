//Importar la libreria
import express from 'express';
//validar los datos que recibimos.
import {check ,param } from "express-validator"
import { deleteServicio, getAllServicios, getServiciosId, postCreateAServicio, updateServicio } from '../controllers/controllersServicios.js';
//comprueba los errores de validación
import {validateImputs} from "../middlewares/validateImputs.js"


//Crea una instancia del enrutador de Express para gestionar las rutas de servicion
const routerServicios = express.Router();

/**
 * @openapi
 * /api/v1/servicios:
 *   get:
 *     tags:
 *       - Servicios
 *     summary: Obtener todos los servicios
 *     description: Devuelve el listado completo de servicios.
 *     responses:
 *       200:
 *         description: Servicios obtenidos correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 msg:
 *                   type: string
 *                   example: Servicios obtenidos correctamente
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Servicio'
 *       500:
 *         description: Error del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: false
 *                 msg:
 *                   type: string
 *                   example: Error del servidor
 */
// Define una ruta GET en '/servicios' que ejecuta la función controladora 
//trae todos los servicios de la base de datos 
routerServicios.get('/servicios',
     getAllServicios);

/**
 * @openapi
 * /api/v1/servicios/{id}:
 *   get:
 *     tags:
 *       - Servicios
 *     summary: Obtener un servicio por ID
 *     description: Devuelve un servicio según su identificador numérico.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Identificador del servicio.
 *     responses:
 *       200:
 *         description: Servicio obtenido.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 msg:
 *                   type: string
 *                   example: Servicio obtenido
 *                 data:
 *                   $ref: '#/components/schemas/Servicio'
 *       400:
 *         description: ID inválido (debe ser entero >= 1).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorValidacion'
 *       404:
 *         description: Servicio no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: false
 *                 msg:
 *                   type: string
 *                   example: Servicio no encontrado
 *       500:
 *         description: Error del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaGenerica'
 */
//trae el servicio con el ID espeficico de la base de datos 
routerServicios.get('/servicios/:id',
    [
    param('id').isInt({min:1}).withMessage('dato incorrecto'), 
    validateImputs
    ]
    , getServiciosId);

/**
 * @openapi
 * /api/v1/servicios/{id}:
 *   delete:
 *     tags:
 *       - Servicios
 *     summary: Eliminar un servicio por ID
 *     description: Elimina un servicio existente y devuelve el registro eliminado.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Identificador del servicio.
 *     responses:
 *       200:
 *         description: Servicio eliminado.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 msg:
 *                   type: string
 *                   example: Servicio eliminado
 *                 data:
 *                   $ref: '#/components/schemas/Servicio'
 *       400:
 *         description: ID inválido (debe ser entero >= 1).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorValidacion'
 *       404:
 *         description: Servicio no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: false
 *                 msg:
 *                   type: string
 *                   example: Servicio no encontrado
 *       500:
 *         description: Error del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaGenerica'
 */
//elimina un servicio de la base de datos 
routerServicios.delete('/servicios/:id',
    [
    param('id').isInt({min:1}).withMessage('dato incorrecto'),
    validateImputs
    ]
    , deleteServicio );

/**
 * @openapi
 * /api/v1/servicios/{id}:
 *   put:
 *     tags:
 *       - Servicios
 *     summary: Actualizar un servicio por ID
 *     description: Actualiza nombre y descripción de un servicio existente.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Identificador del servicio.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ServicioInput'
 *     responses:
 *       200:
 *         description: Servicio actualizado.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 msg:
 *                   type: string
 *                   example: Servicio actualizado
 *                 data:
 *                   $ref: '#/components/schemas/Servicio'
 *       400:
 *         description: Datos inválidos (nombre/descripcion obligatorios o id inválido).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorValidacion'
 *       404:
 *         description: Servicio no encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: false
 *                 msg:
 *                   type: string
 *                   example: Servicio no encontrado
 *       500:
 *         description: Error del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaGenerica'
 */
//actualiza un servicio de la base de datos
routerServicios.put('/servicios/:id',
    [
    //validar nombre, descripcion, id (actualizar)
    check('nombre').trim().notEmpty().withMessage('El nombre es obligatorio'),
    check('descripcion').trim().notEmpty().withMessage('La descripcion es obligatorio'),
    param('id').isInt({min:1}).withMessage('dato incorrecto'),
    //recoger todos los errores 
    validateImputs
    ]
    ,updateServicio );

/**
 * @openapi
 * /api/v1/servicios:
 *   post:
 *     tags:
 *       - Servicios
 *     summary: Crear un servicio
 *     description: Crea un nuevo servicio. La respuesta exitosa usa estado 200 en la implementación actual.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ServicioInput'
 *     responses:
 *       200:
 *         description: Servicio creado correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok:
 *                   type: boolean
 *                   example: true
 *                 msg:
 *                   type: string
 *                   example: Servicio creado correctamente
 *                 data:
 *                   $ref: '#/components/schemas/Servicio'
 *       400:
 *         description: Datos inválidos (nombre/descripcion obligatorios).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorValidacion'
 *       500:
 *         description: Error del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaGenerica'
 */
//Crea un servicio de la base de datos
routerServicios.post('/servicios',
    [
    //validar nombre, descripcion 
    check('nombre').trim().notEmpty().withMessage('El nombre es obligatorio'),
    check('descripcion').trim().notEmpty().withMessage('La descripcion es obligatorio'),
    //recoger todos los errores 
    validateImputs
    ]
    , postCreateAServicio);


//lo que hay que exponer
export default routerServicios;
