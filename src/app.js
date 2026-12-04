
//Importar la libreria
import express from 'express';
import "dotenv/config";
import helmet from "helmet";

import routerServicios from './routes/routesServicios.js';
import routersProductos from './routes/routesProsductos.js';
import routesUser from './routes/routesUser.js';


const app = express();
app.use(helmet());
//seguridad, middle

//donde se despliega 
const port = process.env.PORT || 3000;
//middleword para todo el archivo
app.use(express.urlencoded())


//lo que nos entra a traves del formulario 
//midrdlee de body.parse 


app.use(express.json());
app.use('/api/v1', routerServicios);
app.use('/api/v1', routersProductos);
app.use('/api/v1', routesUser);

//poner a la app a la escucha de un puerto y especificarf el puerto 
app.listen(port, () => {
    console.log('Servidor en puerto', port);
});
