//Importar la libreria
import express from 'express';
//
import { deleteProducto, getAllSProductos, getProductoId, postCreateProducto, putActualizarProducto } from '../controllers/controllersProductos.js';

// Crea una instancia del enrutador de Express para gestionar las rutas de productos
const routersProductos = express.Router();

// Define una ruta GET en '/productos' que ejecuta la función controladora 
//trae todos los productos de la base de datos 
routersProductos.get('/productos', getAllSProductos);
//trae el producto con el ID espeficico de la base de datos 
routersProductos.get('/productos/:id', getProductoId);
//elimina un producto de la base de datos 
routersProductos.delete('/productos', deleteProducto);
//actualiza un producto de la base de datos
routersProductos.put('/productos', putActualizarProducto);
//Crea un producto de la base de datos
routersProductos.post('/productos', postCreateProducto);

//lo que hay que exponer
export default routersProductos;