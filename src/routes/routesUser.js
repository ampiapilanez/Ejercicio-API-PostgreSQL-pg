import express from 'express';
import {check ,param,validationResult} from "express-validator"
import {validateImputs} from "../middlewares/validateImputs.js"
import {} from "../controllers/controllersUser.js"


const routesUser = express.Router();

//register (validar nombre, email y contraseña entre 6 y 10 caracteres)
routesUser.post('/new', 
    [
    validacion
    ]
, createUser)

//RENOVAR USUARIO
//login (se debe validar el email y la contraseña debe tener entre 6 y 10 caracteres)
routesUser.post('/', 
    [
        validacion
    ]
, loginUsewr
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

