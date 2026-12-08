import swaggerJSDoc from "swagger-jsdoc";

const port = process.env.PORT || 3000;

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "API Node2",
      version: "1.0.0",
      description:
        "Documentación de la API Express. La autenticación Bearer JWT está definida como esquema, pero actualmente no hay rutas protegidas por JWT en el código (el middleware de validación JWT existe pero no se aplica en las rutas).",
    },
    servers: [
      {
        url: `http://localhost:${port}`,
        description: "Servidor local",
      },
    ],
    tags: [
      { name: "Autenticación", description: "Operaciones de autenticación de usuarios" },
      { name: "Productos", description: "Operaciones sobre productos" },
      { name: "Servicios", description: "Operaciones sobre servicios" },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description:
            "Autenticación Bearer JWT. Esquema definido según el helper JWT del proyecto. No se aplica a rutas porque ninguna ruta está protegida actualmente en el código.",
        },
      },
      schemas: {
        Usuario: {
          type: "object",
          description:
            "Esquema de usuario basado en la tabla `usuario` y en las respuestas reales del código.",
          properties: {
            id: {
              type: "integer",
              description: "Identificador único (SERIAL PRIMARY KEY).",
              example: 1,
            },
            nombre: {
              type: "string",
              description: "Nombre del usuario (VARCHAR(100), NOT NULL).",
              example: "Ana Pérez",
            },
            email: {
              type: "string",
              format: "email",
              description: "Correo electrónico del usuario (VARCHAR(150), NOT NULL, UNIQUE).",
              example: "ana@example.com",
            },
            password: {
              type: "string",
              description:
                "Contraseña almacenada (VARCHAR(100), NOT NULL). En la base de datos se guarda encriptada con bcrypt al registrarse.",
              example: "$2b$10$hash...",
            },
            role: {
              type: "string",
              description: "Rol del usuario (VARCHAR(100), NOT NULL, DEFAULT 'user').",
              example: "user",
            },
          },
        },
        UsuarioRegistroInput: {
          type: "object",
          description: "Datos requeridos para registrar un usuario (POST /api/v1/auth/new).",
          required: ["nombre", "email", "password"],
          properties: {
            nombre: {
              type: "string",
              description: "Nombre obligatorio (no vacío).",
              example: "Ana Pérez",
            },
            email: {
              type: "string",
              format: "email",
              description: "Email obligatorio con formato válido.",
              example: "ana@example.com",
            },
            password: {
              type: "string",
              description: "Contraseña obligatoria. Validación actual: entre 6 y 10 caracteres.",
              minLength: 6,
              maxLength: 10,
              example: "123456",
            },
          },
        },
        UsuarioLoginInput: {
          type: "object",
          description: "Datos requeridos para iniciar sesión (POST /api/v1/auth/).",
          required: ["email", "password"],
          properties: {
            email: {
              type: "string",
              format: "email",
              description: "Email obligatorio con formato válido.",
              example: "ana@example.com",
            },
            password: {
              type: "string",
              description: "Contraseña obligatoria (no vacía).",
              example: "123456",
            },
          },
        },
        Producto: {
          type: "object",
          description:
            "Esquema de producto basado en la tabla `producto` y en las respuestas reales del código.",
          properties: {
            id: {
              type: "integer",
              description: "Identificador único (SERIAL PRIMARY KEY).",
              example: 1,
            },
            nombre: {
              type: "string",
              description: "Nombre del producto (VARCHAR(150), NOT NULL).",
              example: "Producto A",
            },
            descripcion: {
              type: "string",
              description: "Descripción del producto (VARCHAR(150), NOT NULL).",
              example: "Descripción del producto A",
            },
          },
        },
        ProductoInput: {
          type: "object",
          description: "Datos requeridos para crear o actualizar un producto.",
          required: ["nombre", "descripcion"],
          properties: {
            nombre: {
              type: "string",
              description: "Nombre obligatorio (no vacío).",
              example: "Producto A",
            },
            descripcion: {
              type: "string",
              description: "Descripción obligatoria (no vacía).",
              example: "Descripción del producto A",
            },
          },
        },
        Servicio: {
          type: "object",
          description:
            "Esquema de servicio basado en la tabla `servicios` (PostgreSQL/Supabase). Clave primaria `id` autoincremental (SERIAL). Campos: `id`, `nombre`, `descripcion`.",
          properties: {
            id: {
              type: "integer",
              description: "Identificador único (SERIAL PRIMARY KEY).",
              example: 1,
            },
            nombre: {
              type: "string",
              description: "Nombre del servicio (VARCHAR(255), puede ser NULL según el esquema actual).",
              example: "Servicio A",
            },
            descripcion: {
              type: "string",
              description: "Descripción del servicio (VARCHAR(255), puede ser NULL según el esquema actual).",
              example: "Descripción del servicio A",
            },
          },
        },
        ServicioInput: {
          type: "object",
          description: "Datos requeridos para crear o actualizar un servicio.",
          required: ["nombre", "descripcion"],
          properties: {
            nombre: {
              type: "string",
              description: "Nombre obligatorio (no vacío).",
              example: "Servicio A",
            },
            descripcion: {
              type: "string",
              description: "Descripción obligatoria (no vacía).",
              example: "Descripción del servicio A",
            },
          },
        },
        ErrorValidacion: {
          type: "object",
          description:
            "Respuesta de error de validación generada por el middleware `validateImputs` (express-validator). Nota: en el código actual `ok` se devuelve como `true` en este caso.",
          properties: {
            ok: {
              type: "boolean",
              example: true,
              description:
                "Valor devuelto por el middleware actual cuando hay errores de validación (true).",
            },
            errors: {
              type: "object",
              description:
                "Objeto con errores mapeados por campo (formato de `express-validator` mapped()).",
              additionalProperties: true,
            },
          },
        },
        RespuestaGenerica: {
          type: "object",
          properties: {
            ok: { type: "boolean" },
            msg: { type: "string" },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.js"],
};

export const swaggerSpec = swaggerJSDoc(options);
