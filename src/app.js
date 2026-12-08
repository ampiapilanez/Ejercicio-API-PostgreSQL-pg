
//Importar la libreria
import express from "express";
import "dotenv/config";
import helmet from "helmet";
import cors from 'cors';
import cookieParser from "cookie-parser";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger.js";


import routerServicios from './routes/routesServicios.js';
import routersProductos from './routes/routesProductos.js';
import routesAuth from './routes/authRuter.js';


const app = express();
//seguridad, middle
app.use(helmet());

app.use(cors());


//donde se despliega - PUERTO DEL SERVIDOR
const port = process.env.PORT || 3000;
//middleword para todo el archivo
app.use(cookieParser())
app.use(express.urlencoded())
app.use(express.json());


//RUTAS
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api/v1', routerServicios);
app.use('/api/v1', routersProductos);
app.use('/api/v1/auth', routesAuth);

//ARRANCA EL SERVIDOR 
app.listen(port, () => {
    console.log('Servidor en puerto', port);
});
