const TareaModel = require('../models/tareaModel');

const TareaController = {
    async crearTarea(req, res) {
        try {
            const nuevaTarea = await TareaModel.create(req.body);
            res.status(201).json(nuevaTarea);
        } catch (error) {
            res.status(500).json({ error: 'Error al crear la tarea: ' + error.message });
        }
    },

    async obtenerTareas(req, res) {
        try {
            const tareas = await TareaModel.findAll(req.query);
            res.json(tareas);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener tareas: ' + error.message });
        }
    },

    async obtenerTareaPorId(req, res) {
        try {
            const tarea = await TareaModel.findById(req.params.id);
            if (!tarea) return res.status(404).json({ message: 'Tarea no encontrada' });
            res.json(tarea);
        } catch (error) {
            res.status(500).json({ error: 'Error al obtener la tarea' });
        }
    },

    async actualizarTarea(req, res) {
        try {
            const tareaActualizada = await TareaModel.update(req.params.id, req.body);
            if (!tareaActualizada) return res.status(404).json({ message: 'Tarea no encontrada o sin datos para actualizar' });
            res.json(tareaActualizada);
        } catch (error) {
            res.status(500).json({ error: 'Error al actualizar la tarea' });
        }
    },

    async eliminarTarea(req, res) {
        try {
            const eliminado = await TareaModel.delete(req.params.id);
            if (!eliminado) return res.status(404).json({ message: 'Tarea no encontrada' });
            res.json({ message: 'Tarea eliminada exitosamente' });
        } catch (error) {
            res.status(500).json({ error: 'Error al eliminar la tarea' });
        }
    }
};

module.exports = TareaController;