const { Op } = require('sequelize');
const Publicacion = require('../models/publicacion.model');
const Empleado = require('../models/empleado.model');

const publicacionCtrl = {};

/**
 * @swagger
 * components:
 *   schemas:
 *     Publicacion:
 *       type: object
 *       required:
 *         - titulo
 *         - contenido
 *         - fechaPublicacion
 *         - vigente
 *         - empleadoId
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autogenerado
 *         titulo:
 *           type: string
 *         contenido:
 *           type: string
 *         imagenAsociada:
 *           type: string
 *           description: Imagen en formato base64
 *         fechaPublicacion:
 *           type: string
 *         vigente:
 *           type: boolean
 *         empleadoId:
 *           type: integer
 */

/**
 * @swagger
 * /api/publicacion:
 *   post:
 *     summary: Dar de alta una Publicación
 *     tags: [Publicaciones]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Publicacion'
 *     responses:
 *       200:
 *         description: Publicación registrada.
 *       400:
 *         description: Error registrando la publicación.
 */
publicacionCtrl.createPublicacion = async (req, res) => {
    try {
        await Publicacion.create(req.body);

        res.json({
            status: '1',
            msg: 'Publicación registrada.'
        });

    } catch (error) {
        res.status(400).json({
            status: '0',
            msg: 'Error registrando publicación.',
            error: error.message
        });
    }
};

/**
 * @swagger
 * /api/publicacion:
 *   get:
 *     summary: Recuperar TODAS las publicaciones
 *     tags: [Publicaciones]
 *     responses:
 *       200:
 *         description: Lista completa con información de empleados.
 *       500:
 *         description: Error al obtener publicaciones.
 */
publicacionCtrl.getPublicaciones = async (req, res) => {
    try {
        const publicaciones = await Publicacion.findAll({
            include: [
                {
                    model: Empleado,
                    as: 'empleado'
                }
            ]
        });

        res.json(publicaciones);

    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error al obtener publicaciones.'
        });
    }
};

/**
 * @swagger
 * /api/publicacion/{id}:
 *   put:
 *     summary: Modificar una publicación
 *     tags: [Publicaciones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Publicacion'
 *     responses:
 *       200:
 *         description: Publicación actualizada.
 */
publicacionCtrl.editPublicacion = async (req, res) => {
    try {
        await Publicacion.update(req.body, {
            where: {
                id: req.params.id
            }
        });

        res.json({
            status: '1',
            msg: 'Publicación actualizada.'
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
 * /api/publicacion/{id}:
 *   delete:
 *     summary: Eliminar una publicación
 *     tags: [Publicaciones]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Publicación eliminada.
 */
publicacionCtrl.deletePublicacion = async (req, res) => {
    try {
        await Publicacion.destroy({
            where: {
                id: req.params.id
            }
        });

        res.json({
            status: '1',
            msg: 'Publicación eliminada.'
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
 * /api/publicacion/buscar:
 *   post:
 *     summary: Búsqueda combinada de publicaciones (Título y Vigencia)
 *     tags: [Publicaciones]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *               vigente:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Resultados de la búsqueda.
 */
publicacionCtrl.buscarPublicaciones = async (req, res) => {
    try {
        const { titulo, vigente } = req.body;

        const resultados = await Publicacion.findAll({
            where: {
                titulo: {
                    [Op.iLike]: `%${titulo}%`
                },
                vigente: vigente
            },
            include: [
                {
                    model: Empleado,
                    as: 'empleado'
                }
            ]
        });

        res.json(resultados);

    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error en la búsqueda.'
        });
    }
};

module.exports = publicacionCtrl;