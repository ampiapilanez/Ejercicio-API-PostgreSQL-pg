//los resultados acomulados de las rutas 
import {validationResult} from "express-validator"


/**
 * Middleware que valida el resultado de las reglas de `express-validator`.
 * Si existen errores de validación responde con estado 400 y el detalle; en caso contrario continúa.
 *
 * @param {import('express').Request} req - Petición HTTP con los resultados de validación.
 * @param {import('express').Response} res - Respuesta HTTP.
 * @param {import('express').NextFunction} next - Continúa con el siguiente middleware.
 * @returns {void|import('express').Response} Respuesta 400 si hay errores; si no, delega con `next()`.
 */
export const validateImputs = (req, res, next) => {

    //duevelve clase con sus errores 
    const errors = validationResult(req)

//si el array NO esta vacio 
//isEmpte metodo de validation
    if(!errors.isEmpty()){
        return res.status(400).json({
            ok:true,
            //al detectra fallos gestionar la salida
            //mapped: mostrar errores junto a cada imput (front)
            errors: errors.mapped()
        })
    }
    next()
}
