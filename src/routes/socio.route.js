const express = require('express');
const router = express.Router();
const socioCtrl = require('../controllers/socio.controller');

router.get('/', socioCtrl.getSocios);
router.get('/activos', socioCtrl.getSociosActivos); // Endpoint específico para activos
router.post('/', socioCtrl.createSocio);
router.put('/:id', socioCtrl.editSocio);
router.delete('/:id', socioCtrl.deleteSocio);

module.exports = router;