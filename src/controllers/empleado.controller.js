const Empleado = require('../models/empleado.model');

const empleadoCtrl = {};

/**
 * @swagger
 * components:
 *   schemas:
 *     Empleado:
 *       type: object
 *       required:
 *         - nombre
 *         - apellido
 *         - dni
 *         - email
 *       properties:
 *         id:
 *           type: integer
 *           description: ID autogenerado
 *         nombre:
 *           type: string
 *         apellido:
 *           type: string
 *         dni:
 *           type: string
 *         email:
 *           type: string
 *       example:
 *         nombre: "Juan"
 *         apellido: "Perez"
 *         dni: "12345678"
 *         email: "juan@correo.com"
 */

/**
 * @swagger
 * /api/empleado:
 *   post:
 *     summary: Dar de alta un Empleado
 *     tags: [Empleados]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Empleado'
 *     responses:
 *       200:
 *         description: Empleado registrado.
 */
empleadoCtrl.createEmpleado = async (req, res) => {
    try {
        await Empleado.create(req.body);

        res.json({
            status: '1',
            msg: 'Empleado registrado.'
        });

    } catch (error) {
        res.status(400).json({
            status: '0',
            msg: 'Error procesando operacion.'
        });
    }
};

/**
 * @swagger
 * /api/empleado:
 *   get:
 *     summary: Obtener todos los Empleados
 *     tags: [Empleados]
 *     responses:
 *       200:
 *         description: Lista de empleados.
 */
empleadoCtrl.getEmpleados = async (req, res) => {
    try {
        const empleados = await Empleado.findAll();

        res.json(empleados);

    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error al obtener empleados.'
        });
    }
};

/**
 * @swagger
 * /api/empleado/{id}:
 *   get:
 *     summary: Obtener un Empleado
 *     tags: [Empleados]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Empleado encontrado.
 *       404:
 *         description: Empleado no encontrado.
 */
empleadoCtrl.getEmpleado = async (req, res) => {
    try {
        const empleado = await Empleado.findByPk(req.params.id);

        if (!empleado) {
            return res.status(404).json({
                status: '0',
                msg: 'Empleado no encontrado.'
            });
        }

        res.json(empleado);

    } catch (error) {
        res.status(500).json({
            status: '0',
            msg: 'Error al obtener el empleado.'
        });
    }
};

/**
 * @swagger
 * /api/empleado/{id}:
 *   put:
 *     summary: Modificar un Empleado
 *     tags: [Empleados]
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
 *             $ref: '#/components/schemas/Empleado'
 *     responses:
 *       200:
 *         description: Empleado actualizado.
 */
empleadoCtrl.editEmpleado = async (req, res) => {
    try {
        await Empleado.update(req.body, {
            where: {
                id: req.params.id
            }
        });

        res.json({
            status: '1',
            msg: 'Empleado actualizado.'
        });

    } catch (error) {
        res.status(400).json({
            status: '0',
            msg: 'Error procesando operacion.'
        });
    }
};

/**
 * @swagger
 * /api/empleado/{id}:
 *   delete:
 *     summary: Eliminar un Empleado
 *     tags: [Empleados]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Empleado eliminado.
 */
empleadoCtrl.deleteEmpleado = async (req, res) => {
    try {
        await Empleado.destroy({
            where: {
                id: req.params.id
            }
        });

        res.json({
            status: '1',
            msg: 'Empleado eliminado.'
        });

    } catch (error) {
        res.status(400).json({
            status: '0',
            msg: 'Error procesando operacion.'
        });
    }
};

module.exports = empleadoCtrl;