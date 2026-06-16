const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('proyectodb', 'postgres', '22570', {
    host: 'localhost',
    dialect: 'postgres',
    logging: false, // Desactiva los logs de Sequelize
});

sequelize.authenticate()
.then(() => {
    console.log('Conexión a la base de datos PostgreSQL establecida exitosamente.');
})
.catch((err) => {
    console.error('Error al conectar a la base de datos:', err);
});

module.exports = sequelize;