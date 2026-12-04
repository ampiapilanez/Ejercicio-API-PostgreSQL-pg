
//TABLA SERVICIOS 
CREATE TABLE servicios { 
  servicio int NOT NULL AUTO_INCREMENT, 
  nombre varchar(255), 
  descripcion varchar(255), 
};

//TABLA PRODUCTOS 
CREATE TABLE producto (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL,
  descripcion VARCHAR(150) NOT NULL
);

//TABLA USUARIOS 
CREATE TABLE usuario (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(100)NOT NULL,
  role VARCHAR(100)NOT NULL DEFAULT 'user'
);
