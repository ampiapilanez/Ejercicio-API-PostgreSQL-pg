import express from 'express';
import {check ,param,validationResult} from "express-validator"
import {validateImputs} from "../middlewares/validateImputs.js"
import {createUser, loginUser} from "../controllers/authController.js"


const routesUser = express.Router();

//register (validar nombre, email y contraseña entre 6 y 10 caracteres)
routesUser.post('/new', 
    [
    check('nombre')
        .not().isEmpty()
        .withMessage('El nombre es obligatorio'),

    check('email')
        .not().isEmpty()
        .withMessage('La email es obligatorio'),

    check('passsword'
        .trim()
        .not().isEmpty()
        .withMessage('La contraseña es obligatoria')
        .isByteLength({ min: 6, max: 10 }))
        .withMessage('La contraseña debe tener entre 6 y 10 caracteres'),
    ]
, createUser)

//RENOVAR USUARIO
//login (se debe validar el email y la contraseña debe tener entre 6 y 10 caracteres)
routesUser.post('/', 
    [
    check('email')
        .not().isEmpty()
        .withMessage('La email es obligatorio'),

    check('passsword'
        .trim()
        .not().isEmpty()
        .withMessage('La contraseña es obligatoria')
        .isByteLength({ min: 6, max: 10 }))
        .withMessage('La contraseña debe tener entre 6 y 10 caracteres'),
    ]
, loginUser
)

//RENOVAR TOKEN 
routesUser.get('/renew', 
    validarJWT
, renewToken
)

//profile (solo accesible para usuarios con rol admin)
routesUser.get('/profile', 
    [
        validarJWT,
        esAdminRole
    ]
, getUserProfile
)

//lo que hay que exponer
export default routesUser;
//ruta renovacion del token ('/renew')
//ruta profile ('/profile')