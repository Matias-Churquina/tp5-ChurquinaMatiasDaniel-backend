const Transaccion = require('../models/transaccion.model');

const transaccionCtrl = {};

/**
 * @swagger
 * components:
 *   schemas:
 *     Transaccion:
 *       type: object
 *       required:
 *         - idiomaOrigen
 *         - textoOrigen
 *         - idiomaDestino
 *         - textoDestino
 *         - emailCliente
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autogenerado del log
 *         idiomaOrigen:
 *           type: string
 *           description: Idioma de origen (ej. es, en)
 *         textoOrigen:
 *           type: string
 *           description: Texto original a traducir
 *         idiomaDestino:
 *           type: string
 *           description: Idioma al que se traduce
 *         textoDestino:
 *           type: string
 *           description: Texto ya traducido
 *         emailCliente:
 *           type: string
 *           description: Correo del cliente que realizó la transacción
 *       example:
 *         idiomaOrigen: "es"
 *         textoOrigen: "Hola mundo"
 *         idiomaDestino: "en"
 *         textoDestino: "Hello world"
 *         emailCliente: "cliente@correo.com"
 */

/**
 * @swagger
 * /api/transaccion:
 *   post:
 *     summary: Dar de alta una Transacción
 *     tags: [Transacciones]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Transaccion'
 *     responses:
 *       200:
 *         description: Transacción registrada en el log.
 *       400:
 *         description: Error al registrar la transacción.
 */
transaccionCtrl.createTransaccion = async (req, res) => {
    try {
        await Transaccion.create(req.body);

        res.json({
            status: '1',
            msg: 'Transacción registrada en el log.'
        });
    } catch (error) {
        res.status(400).json({
            status: '0',
            msg: 'Error al registrar la transacción.',
            error: error.message
        });
    }
};

/**
 * @swagger
 * /api/transaccion:
 *   get:
 *     summary: Recuperar TODAS las Transacciones Registradas
 *     tags: [Transacciones]
 *     responses:
 *       200:
 *         description: Lista de todas las transacciones históricas.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Transaccion'
 *       500:
 *         description: Error al obtener transacciones.
 */
transaccionCtrl.getTransacciones = async (req, res) => {
    try {
        const transacciones = await Transaccion.findAll();

        res.json(transacciones);
    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error al obtener transacciones.'
        });
    }
};

/**
 * @swagger
 * /api/transaccion/cliente/{email}:
 *   get:
 *     summary: Recuperar el histórico de un determinado cliente
 *     tags: [Transacciones]
 *     parameters:
 *       - in: path
 *         name: email
 *         schema:
 *           type: string
 *         required: true
 *         description: Email del cliente para filtrar sus transacciones
 *     responses:
 *       200:
 *         description: Lista de transacciones del cliente especificado.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Transaccion'
 *       500:
 *         description: Error al filtrar por email.
 */
transaccionCtrl.getTransaccionesByEmail = async (req, res) => {
    try {
        const { email } = req.params;

        const transacciones = await Transaccion.findAll({
            where: {
                emailCliente: email
            }
        });

        res.json(transacciones);
    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error al filtrar por email.'
        });
    }
};

/**
 * @swagger
 * /api/transaccion/idiomas/{origen}/{destino}:
 *   get:
 *     summary: Recuperar Transacciones por idioma de origen y destino
 *     tags: [Transacciones]
 *     parameters:
 *       - in: path
 *         name: origen
 *         schema:
 *           type: string
 *         required: true
 *         description: Idioma de origen (ej. es)
 *       - in: path
 *         name: destino
 *         schema:
 *           type: string
 *         required: true
 *         description: Idioma de destino (ej. en)
 *     responses:
 *       200:
 *         description: Lista de transacciones que coinciden con los idiomas solicitados.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Transaccion'
 *       500:
 *         description: Error al filtrar por idiomas.
 */
transaccionCtrl.getTransaccionesByIdiomas = async (req, res) => {
    try {
        const { origen, destino } = req.params;

        const transacciones = await Transaccion.findAll({
            where: {
                idiomaOrigen: origen,
                idiomaDestino: destino
            }
        });

        res.json(transacciones);
    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error al filtrar por idiomas.'
        });
    }
};

module.exports = transaccionCtrl;