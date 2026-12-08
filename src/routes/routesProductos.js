//Importar la libreria
import express from 'express';
import {check ,param } from "express-validator";
import {validateImputs} from "../middlewares/validateImputs.js";
import { deleteProducto, getAllSProductos, getProductoId, postCreateProducto, updateProducto } from '../controllers/controllersProductos.js';
// Crea una instancia del enrutador de Express para gestionar las rutas de productos
const routersProductos = express.Router();

/**
 * @openapi
 * /api/v1/productos:
 *   get:
 *     tags:
 *       - Productos
 *     summary: Obtener todos los productos
 *     description: Devuelve el listado completo de productos.
 *     responses:
 *       200:
 *         description: Productos obtenidos correctamente.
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
 *                   example: Productos obtenidos correctamente
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Producto'
 *       500:
 *         description: Error al consultar productos.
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
 *                   example: Error el encontrar el productos
 */
// Define una ruta GET en '/productos' que ejecuta la función controladora 
//trae todos los productos de la base de datos 
routersProductos.get('/productos', 
    getAllSProductos);

/**
 * @openapi
 * /api/v1/productos/{id}:
 *   get:
 *     tags:
 *       - Productos
 *     summary: Obtener un producto por ID
 *     description: Devuelve un producto según su identificador numérico.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Identificador del producto.
 *     responses:
 *       200:
 *         description: Producto obtenido.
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
 *                   example: Producto obtenido
 *                 data:
 *                   $ref: '#/components/schemas/Producto'
 *       400:
 *         description: ID inválido (debe ser entero >= 1).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorValidacion'
 *       404:
 *         description: Producto no encontrado.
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
 *                   example: Producto no encontrado
 *       500:
 *         description: Error del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaGenerica'
 */
//trae el producto con el ID espeficico de la base de datos 
routersProductos.get('/productos/:id',
    [
    param('id').isInt({min:1}).withMessage('dato incorrecto'), 
    validateImputs
    ]
    , getProductoId);

/**
 * @openapi
 * /api/v1/productos/{id}:
 *   delete:
 *     tags:
 *       - Productos
 *     summary: Eliminar un producto por ID
 *     description: Elimina un producto existente y devuelve el registro eliminado.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Identificador del producto.
 *     responses:
 *       200:
 *         description: Producto eliminado.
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
 *                   example: Producto eliminado
 *                 data:
 *                   $ref: '#/components/schemas/Producto'
 *       400:
 *         description: ID inválido (debe ser entero >= 1).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorValidacion'
 *       404:
 *         description: Producto no encontrado.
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
 *                   example: Producto no encontrado
 *       500:
 *         description: Error del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaGenerica'
 */
//elimina un producto de la base de datos 
routersProductos.delete('/productos/:id',
    [
    param('id').isInt({min:1}).withMessage('dato incorrecto'),
    validateImputs
    ]
    , deleteProducto);

/**
 * @openapi
 * /api/v1/productos/{id}:
 *   put:
 *     tags:
 *       - Productos
 *     summary: Actualizar un producto por ID
 *     description: Actualiza nombre y descripción de un producto existente.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Identificador del producto.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductoInput'
 *     responses:
 *       200:
 *         description: Producto actualizado.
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
 *                   example: Producto actualizado
 *                 data:
 *                   $ref: '#/components/schemas/Producto'
 *       400:
 *         description: Datos inválidos (nombre/descripcion obligatorios o id inválido).
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorValidacion'
 *       404:
 *         description: Producto no encontrado.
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
 *                   example: Producto no encontrado
 *       500:
 *         description: Error del servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RespuestaGenerica'
 */
//actualiza un producto de la base de datos
routersProductos.put('/productos/:id',
    [
    //validar nombre, descripcion, id (actualizar)
    check('nombre').trim().notEmpty().withMessage('El nombre es obligatorio'),
    check('descripcion').trim().notEmpty().withMessage('La descripcion es obligatorio'),
    param('id').isInt({min:1}).withMessage('dato incorrecto'),
    //recoger todos los errores 
    validateImputs
    ]
    , updateProducto);

/**
 * @openapi
 * /api/v1/productos:
 *   post:
 *     tags:
 *       - Productos
 *     summary: Crear un producto
 *     description: Crea un nuevo producto. La respuesta exitosa usa estado 200 en la implementación actual.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductoInput'
 *     responses:
 *       200:
 *         description: Producto creado correctamente.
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
 *                   example: Producto creado correctamente
 *                 data:
 *                   $ref: '#/components/schemas/Producto'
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
//Crea un producto de la base de datos
routersProductos.post('/productos',
    [
    //validar nombre, descripcion 
    check('nombre').trim().notEmpty().withMessage('El nombre es obligatorio'),
    check('descripcion').trim().notEmpty().withMessage('La descripcion es obligatorio'),
    //recoger todos los errores 
    validateImputs
    ]
    , postCreateProducto);

//lo que hay que exponer
export default routersProductos;
