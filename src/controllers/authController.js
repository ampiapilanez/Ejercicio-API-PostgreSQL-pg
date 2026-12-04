import { userModel } from "../models/model_user.js"


export const createUser = async (req, res) => {


    try {

        // traer nombre, email y password del req.body
        const { nombre, email, password } = req.body

        //si existe con email
        const existe = await buscarPorEmail

        //si hay, no crear usuario

        res.status(201).json({
            ok: true,
            msg: "usuario registrado"
        })

        //si no, encriptar la contraseña 
        import bcrypt from "bcryptjs"
        //transforma contraseña en un hash de 10 digitos
        const passwordEncriptada = bcrypt.hashSync(password, 10)
        //generar el token

        //token en una cookie por proteccion

    } catch (error) {
        res.status(400).json({
            ok: false,
            msg: "no es posible registrar usuario"

        })
    }
}

export const loginUser = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        //si existe con email
        //const existe = await buscarPorEmail (modelo buscar por email)

        //si hay, no crear usuario
        res.status(201).json({
            ok: true,
            msg: "usuario registrado"
        })
        //si no, encriptar la contraseña 

        //generar el token

        //token en una cookie por proteccion
    }

    } catch (error) {
    res.status(400).json({
        ok: false,
        msg: "no es posible registrar usuario"

    })
}