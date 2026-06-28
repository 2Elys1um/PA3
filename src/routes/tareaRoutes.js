const express = require('express');
const router = express.Router();
const TareaController = require('../controllers/tareaController');

router.post('/tareas', TareaController.crearTarea);
router.get('/tareas', TareaController.obtenerTareas); // Soporta filtros vía Query Params
router.get('/tareas/:id', TareaController.obtenerTareaPorId);
router.put('/tareas/:id', TareaController.actualizarTarea);
router.delete('/tareas/:id', TareaController.eliminarTarea);

module.exports = router;