const express = require('express');
const router = express.Router();
const transaccionCtrl = require('../controllers/transaccion.controller');

// Definimos las rutas
router.post('/', transaccionCtrl.createTransaccion);
router.get('/', transaccionCtrl.getTransacciones);

// Rutas con PARAMS
router.get('/cliente/:email', transaccionCtrl.getTransaccionesByEmail);
router.get('/idiomas/:origen/:destino', transaccionCtrl.getTransaccionesByIdiomas);

module.exports = router;