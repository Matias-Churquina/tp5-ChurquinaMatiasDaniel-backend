const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const app = express();

// Middleware
app.use(express.json());
app.use(cors({origin: 'http://localhost:4200'}));

app.set('port', process.env.PORT || 3000);

const swaggerUI = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');

// Configuración básica de Swagger
const swaggerSpec = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'API TP5 - Programación y Servicios Web',
            version: '1.0.0',
            description: 'Documentación de la API para la gestión de Socios, Transacciones, Empleados y Publicaciones.'
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor Local'
            }
        ]
    },
    
    apis: ['./src/routes/*.js', './src/controllers/*.js'] 
};

// Genera la documentación y crea el endpoint para verla
const swaggerDocs = swaggerJsDoc(swaggerSpec);
app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerDocs));

// Carga el modulo de direccionamiento de rutas
app.use('/api/socio', require('./src/routes/socio.route'));
app.use('/api/transaccion', require('./src/routes/transaccion.route'));
app.use('/api/empleado', require('./src/routes/empleado.route'));
app.use('/api/publicacion', require('./src/routes/publicacion.route'));

// Test database connection
sequelize.sync({ force: false })
.then(() => {
    console.log('Tablas postgres sincronizadas');
    app.listen(app.get('port'), () => {
        console.log(`Servidor corriendo en puerto ${app.get('port')}`);
    }); 
})
.catch((err) => {
    console.error('Error al sincronizar las tablas:', err);
});