import bcrypt from "bcryptjs";
//import jwt from "jsonwebtoken";
import { userModel } from "../models/model_user.js"
import { createJWT } from "../helpers/jwt.js";

//---------------------------------------------------------------
/**
 * Registra un nuevo usuario, encripta su contraseña y genera un token de sesión.
 *
 * @async
 * @param {import('express').Request} req - Petición HTTP; `nombre`, `email` y `password` se leen de `req.body`.
 * @param {import('express').Response} res - Respuesta HTTP con el usuario creado y su token.
 * @returns {Promise<void>} Responde con estado 201 y el usuario registrado, 400 si el correo ya existe o falla el registro, o 401 si no se genera el token.
 */
export const createUser = async (req, res) => {
    try {

        // traer nombre, email y password del req.body
        const { nombre, email, password } = req.body;

        //si existe con email
        const existe = await userModel.buscarPorEmail(email);
        //si hay, no crear usuario
        //esto devuelve el número de usuarios encontrados
        if (existe.rows.length) {
            return res.status(400).json({
                ok: false,
                msg: "El usuario ya está registrado"
            });
        }
        //encriptar la contraseña 
        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);
        //console.log(hash)

        const nuevoUsuario = await userModel.createNewUser({
            nombre,
            email,
            password: hash
        });
        const usuario = nuevoUsuario.rows[0];
        const token = createJWT(usuario);

        if (!token) {
            return res.status(401).json({
                ok: false,
                msg: "Token no existe"
            })
        }
        //almaceno en cookies 
        const cookieOption = ('miToken', token, {
            httpOnly: true,
            secure: prosecc.env.NODE_ENV === "produccion",
            sameSite: 'lax',
            maxAge: 1 * 60 * 60 * 1000 // una hora 
        });
        res.cookie("almacenaT", token, cookieOption)

       res.status(201).json({
            ok: true,
            msg: "Usuario registrado correctamente",
            data: usuario,
            token
        })
    } catch (error) {
        // console.log(error);
        res.status(400).json({
            ok: false,
            msg: "no es posible registrar usuario"

        })
    }
}

//-----------------------------------------------------------
/**
 * Valida las credenciales de un usuario.
 *
 * @async
 * @param {import('express').Request} req - Petición HTTP; `email` y `password` se leen de `req.body`.
 * @param {import('express').Response} res - Respuesta HTTP con el resultado del inicio de sesión.
 * @returns {Promise<void>} Responde con estado 200 si las credenciales son válidas, 400 si el usuario no existe, la contraseña es incorrecta o falla el proceso.
 */
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        //const existe = await buscarPorEmail (modelo buscar por email)
        const existe = await userModel.buscarPorEmail(email);
        //si existe con email
        if (!existe.rows.length) {
            return res.status(400).json({
                ok: false,
                msg: "Usuario no encontrado"
            });
        }
        const usuario = existe.rows[0];
        const passwordValida = bcrypt.compareSync(password, usuario.password);
        if (!passwordValida) {
            return res.status(400).json({
                ok: false,
                msg: "Contraseña incorrecta",
                data: usuario.rows

            });
        }
        return res.status(200).json({
            ok: true,
            msg: "Inicio de sesión correcto"
        });
        //generar el token

        //token en una cookie por proteccion

    } catch (error) {
        res.status(400).json({
            ok: false,
            msg: "no es posible registrar usuario"

        })
    }
}

//RENOVAR TOKEN 
/**
 * Renueva el token de sesión de un usuario autenticado.
 * Implementación pendiente: actualmente no renueva ni responde el token.
 *
 * @async
 * @param {import('express').Request} req - Petición HTTP entrante.
 * @param {import('express').Response} res - Respuesta HTTP.
 * @returns {Promise<void>} Sin respuesta definida en la implementación actual.
 */
export const renewToken = async (req, res) => {
    try {
        ok: true;
        msg: ""

    } catch (error) {
        ok: false;
        msg: ""
    }
}

//profile (solo accesible para usuarios con rol admin)
/**
 * Obtiene el perfil del usuario autenticado (solo accesible para administradores).
 * Implementación pendiente: actualmente no devuelve el perfil.
 *
 * @async
 * @param {import('express').Request} req - Petición HTTP entrante.
 * @param {import('express').Response} res - Respuesta HTTP.
 * @returns {Promise<void>} Sin respuesta definida en la implementación actual.
 */
export const getUserProfile = async (req, res) => {
    try {
        ok: true;
        msg: ""
    } catch (error) {
        ok: false;
        msg: ""

    }
}
