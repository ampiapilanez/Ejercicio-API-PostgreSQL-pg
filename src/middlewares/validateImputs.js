//los resultados acomulados de las rutas 
import {validationResult} from "express-validator"


export const validateImputs = (req, res, next) => {

    //duevelve clase con sus errores 
    const errors = validationResult(req)

//si el array NO esta vacio 
//isEmpte metodo de validation
    if(errors.notEmpty()){
        return res.status(400).Json({
            ok:true,
            //al detectra fallos gestionar la salida
            //mapped: mostrar errores junto a cada imput (front)
            errors: errors.mapped()
        })
    }
    next()
}