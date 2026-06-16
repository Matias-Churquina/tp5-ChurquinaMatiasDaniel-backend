const { DataTypes } = require('sequelize');
const sequelize = require('../../config/database');

const Transaccion = sequelize.define('Transaccion', {
    idiomaOrigen: { type: DataTypes.STRING, allowNull: false },
    textoOrigen: { type: DataTypes.TEXT, allowNull: false }, // Usamos TEXT en lugar del 'number' del PDF
    idiomaDestino: { type: DataTypes.STRING, allowNull: false },
    textoDestino: { type: DataTypes.TEXT, allowNull: false },
    emailCliente: { 
        type: DataTypes.STRING, 
        allowNull: false,
        validate: { isEmail: true } 
    }
}, {
    tableName: 'transacciones',
    timestamps: true 
});

module.exports = Transaccion;