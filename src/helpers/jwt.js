import jwt from "jsonwebtoken";

/**
 * Genera un JSON Web Token firmado con la clave secreta del entorno.
 *
 * @param {{ id: number|string, role: string }} usuario - Datos del usuario incluidos en el payload.
 * @returns {string} Token JWT firmado con una expiración de una hora.
 * @throws {Error} Si la firma falla, por ejemplo cuando `SECRET_KEY` no está definida.
 */
export const createJWT = (usuario) => {
    const payload = {
        id: usuario.id,
        role: usuario.role,
    };

    return jwt.sign(payload, process.env.SECRET_KEY, {
        expiresIn: "1h"
    });
};


/**
 * Verifica un JSON Web Token con la clave secreta del entorno.
 * Implementación pendiente: actualmente no recibe el token como parámetro.
 *
 * @returns {void} No devuelve la carga útil verificada.
 * @throws {Error} Si la verificación del token falla.
 */
export const verifyJWT = () => {


    const payload = jwt.verify(token, process.env.SECRET_KEY)
}
