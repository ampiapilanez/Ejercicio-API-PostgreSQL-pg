
import express from 'express';
import {check} from "express-validator"
import {validateImputs} from "../middlewares/validateImputs.js"
import {createUser, loginUser} from "../controllers/authController.js"


const routesAuth = express.Router();

/**
 * @openapi
 * /api/v1/auth/new:
 *   post:
 *     tags:
 *       - Autenticación
 *     summary: Registrar un nuevo usuario
 *     description: |
 *       Crea un usuario nuevo. Valida nombre, email y contraseña. Si el email ya existe, no crea el usuario.
 *       La contraseña se encripta con bcrypt y se genera un JWT (también se intenta guardar en cookie `almacenaT`).
 *       Nota: el middleware de validación devuelve errores con `ok: true` en el código actual.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UsuarioRegistroInput'
 *     responses:
 *       201:
 *         description: Usuario registrado correctamente.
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
 *                   example: Usuario registrado correctamente
 *                 data:
 *                   $ref: '#/components/schemas/Usuario'
 *                 token:
 *                   type: string
 *                   description: JWT firmado (expira en 1h).
 *       400:
 *         description: Datos inválidos, usuario ya registrado o error al registrar.
 *         content:
 *           application/json:
 *             schema:
 *               oneOf:
 *                 - $ref: '#/components/schemas/ErrorValidacion'
 *                 - type: object
 *                   properties:
 *                     ok:
 *                       type: boolean
 *                       example: false
 *                     msg:
 *                       type: string
 *                       example: El usuario ya está registrado
 *       401:
 *         description: No se pudo generar el token.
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
 *                   example: Token no existe
 */
//register (validar nombre, email y contraseña entre 6 y 10 caracteres)
routesAuth.post('/new', 
    [
    check('nombre')
    .trim()
    .notEmpty()
    .withMessage('El nombre es obligatorio'),

check('email')
    .trim()
    .notEmpty()
    .withMessage('El email es obligatorio')
    .isEmail()
    .withMessage('El formato del email no es válido'),

    check('password')
        .trim()
        .not().isEmpty()
        .withMessage('La contraseña es obligatoria')
        .isLength({ min: 6, max: 10 })
        .withMessage('La contraseña debe tener entre 6 y 10 caracteres'),
    ]
, validateImputs
, createUser
)

/**
 * @openapi
 * /api/v1/auth:
 *   post:
 *     tags:
 *       - Autenticación
 *     summary: Iniciar sesión
 *     description: |
 *       Valida credenciales de usuario (email y contraseña). 
 *       Respuesta exitosa actual: devuelve `ok` y `msg` (no devuelve token ni datos de usuario).
 *       Nota: en el código hay lógica/comentarios para generar token/cookie, pero no está implementada en la respuesta.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UsuarioLoginInput'
 *     responses:
 *       200:
 *         description: Inicio de sesión correcto.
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
 *                   example: Inicio de sesión correcto
 *       400:
 *         description: Datos inválidos, usuario no encontrado, contraseña incorrecta o error al procesar.
 *         content:
 *           application/json:
 *             schema:
 *               oneOf:
 *                 - $ref: '#/components/schemas/ErrorValidacion'
 *                 - type: object
 *                   properties:
 *                     ok:
 *                       type: boolean
 *                       example: false
 *                     msg:
 *                       type: string
 *                       examples:
 *                         - Usuario no encontrado
 *                         - Contraseña incorrecta
 *                         - no es posible registrar usuario
 *                     data:
 *                       description: Presente en el caso de contraseña incorrecta en la implementación actual (contiene `usuario.rows`).
 */
//RENOVAR USUARIO
//login (se debe validar el email y la contraseña debe tener entre 6 y 10 caracteres)
routesAuth.post('/', 
    [
        check('email')
            .trim()
            .notEmpty()
            .withMessage('El email es obligatorio')
            .isEmail()
            .withMessage('El formato del email no es válido'),

        check('password')
            .notEmpty()
            .withMessage('La contraseña es obligatoria')
    ]
, validateImputs
, loginUser
)
/*
//RENOVAR TOKEN 
routesAuth.get('/renew', 
// validarJWT
//, renewToken
)
/*
//profile (solo accesible para usuarios con rol admin)
routesAuth.get('/profile', 
    [
    // validarJWT,
    // esAdminRole
    ]
, getUserProfile
)
*/
//lo que hay que exponer
export default routesAuth;
