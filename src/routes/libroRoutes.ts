import express from 'express';
import {
    crearLibro,
    listarLibros,
    obtenerLibro,
    actualizarLibro,
    eliminarLibro,
} from '../controllers/libroController.js';

const router = express.Router();

router.post('/', crearLibro);
router.get('/', listarLibros);
router.get('/:id', obtenerLibro);
router.put('/:id', actualizarLibro);
router.delete('/:id', eliminarLibro);

export default router;