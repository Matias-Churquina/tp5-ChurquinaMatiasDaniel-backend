const Socio = require('../models/socio.model');

const socioCtrl = {};

/**
 * @swagger
 * components:
 *   schemas:
 *     Socio:
 *       type: object
 *       required:
 *         - nombre
 *         - apellido
 *         - dni
 *         - numeroSocio
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autogenerado del socio
 *         nombre:
 *           type: string
 *           description: Nombre del socio
 *         apellido:
 *           type: string
 *           description: Apellido del socio
 *         foto:
 *           type: string
 *           description: URL de la foto de perfil
 *         dni:
 *           type: string
 *           description: Documento Nacional de Identidad
 *         numeroSocio:
 *           type: integer
 *           description: Número de socio único
 *         activo:
 *           type: boolean
 *           description: Estado del socio (Activo/Inactivo)
 *       example:
 *         nombre: "Matias Daniel"
 *         apellido: "Churquina"
 *         foto: "https://misitio.com/fotos/perfil1.jpg"
 *         dni: "41222333"
 *         numeroSocio: 1001
 *         activo: true
 */

/**
 * @swagger
 * /api/socio:
 *   get:
 *     summary: Recuperar TODOS los Socios
 *     tags: [Socios]
 *     responses:
 *       200:
 *         description: Lista completa de todos los socios registrados.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Socio'
 *       500:
 *         description: Error en el servidor al obtener los socios.
 */
socioCtrl.getSocios = async (req, res) => {
    try {
        const socios = await Socio.findAll();
        res.json(socios);
    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error al obtener los socios.'
        });
    }
};

/**
 * @swagger
 * /api/socio/activos:
 *   get:
 *     summary: Recuperar los socios ACTIVOS
 *     tags: [Socios]
 *     responses:
 *       200:
 *         description: Lista de socios que se encuentran activos.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Socio'
 *       500:
 *         description: Error en el servidor al obtener los socios activos.
 */
socioCtrl.getSociosActivos = async (req, res) => {
    try {
        const sociosActivos = await Socio.findAll({
            where: {
                activo: true
            }
        });

        res.json(sociosActivos);
    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error al obtener los socios activos.'
        });
    }
};

/**
 * @swagger
 * /api/socio:
 *   post:
 *     summary: Dar de alta un Socio
 *     tags: [Socios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Socio'
 *     responses:
 *       200:
 *         description: Socio guardado exitosamente.
 *       400:
 *         description: Error procesando la operación.
 */
socioCtrl.createSocio = async (req, res) => {
    try {
        await Socio.create(req.body);

        res.json({
            status: '1',
            msg: 'Socio guardado.'
        });
    } catch (error) {
        res.status(400).json({
            status: '0',
            msg: 'Error procesando operación.'
        });
    }
};

/**
 * @swagger
 * /api/socio/{id}:
 *   put:
 *     summary: Modificar un Socio
 *     tags: [Socios]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del socio a modificar
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Socio'
 *     responses:
 *       200:
 *         description: Socio actualizado exitosamente.
 *       400:
 *         description: Error procesando la operación.
 */
socioCtrl.editSocio = async (req, res) => {
    try {
        await Socio.update(req.body, {
            where: {
                id: req.params.id
            }
        });

        res.json({
            status: '1',
            msg: 'Socio actualizado.'
        });
    } catch (error) {
        res.status(400).json({
            status: '0',
            msg: 'Error procesando la operación.'
        });
    }
};

/**
 * @swagger
 * /api/socio/{id}:
 *   delete:
 *     summary: Eliminar un Socio
 *     tags: [Socios]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: El ID del socio a eliminar
 *     responses:
 *       200:
 *         description: Socio eliminado exitosamente.
 *       400:
 *         description: Error procesando la operación.
 */
socioCtrl.deleteSocio = async (req, res) => {
    try {
        await Socio.destroy({
            where: {
                id: req.params.id
            }
        });

        res.json({
            status: '1',
            msg: 'Socio eliminado.'
        });
    } catch (error) {
        res.status(400).json({
            status: '0',
            msg: 'Error procesando la operación.'
        });
    }
};

module.exports = socioCtrl;