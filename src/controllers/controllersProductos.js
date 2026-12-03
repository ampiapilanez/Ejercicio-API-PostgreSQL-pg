//Controlador asíncrono que obtiene todos los productos y los devuelve en formato JSON
export const getAllSProductos = async (req, res) => {
    try {
        //Aquí irá la consulta asíncrona (await) a la base de datos para traer los productos
        //Si todo sale bien, responde con estado 200 (por defecto) y los datos en JSON
        res.json({
            ok: true,
            msg: 'Listado de productos'
        })
    } catch (error) {
        //Si falla la petición o la base de datos, captura el error y responde con código 500 (Error interno del servidor)
        res.status(500).json({
            ok: false,
            msg: "Error del producto"
        })

    };
};

// Controlador asíncrono que obtiene los productos con un id especifico y los devuelve en formato JSON
export const getProductoId = async (req, res) => {
    
    try {
        //llamada  a la base de datos 
        res.json({
            ok: true,
            msg: 'Producto con id especifico'
        })
    } catch (error) {
        res.status(500).json({
            ok: false,
            msg: "Error del servidor"
        })
    };
};   
//Controlador asíncrono que elimina productos y los devuelve en formato JSON
export const deleteProducto = async (req, res) => {
    try {
        res.json({
            ok: true,
            msg: "Servicio eliminado"
    })   
    } catch (error) {
        res.status(500).json ({
            ok: false,
            msg: "Error del servidor"
        })
        
    }
}
//Controlador asíncrono que actualiza productos y los devuelve en formato JSON
export const putActualizarProducto = async (req, res) => {
    try {
        res.json({
            ok: true, 
            msg: "Servicio actualizado"
        })
    } catch (error) {
        res.status(500).json({
            ok: false, 
            msg: "Error del servidor"
        })   
    }
}
//Controlador asíncrono que crea los productos y los devuelve en formato JSON
export const postCreateProducto = async (req, res) => {
    try {
        res.json({
            ok: true, 
            msg: "Servicio creado"
        })
    } catch (error) {
        res.status(500).json({
            ok: false, 
            msg: "Error del servidor"
        })   
    }
}
