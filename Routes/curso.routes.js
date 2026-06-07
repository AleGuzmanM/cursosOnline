const express = require('express');
const router = express.Router();

const cursoController = require('../Controllers/curso.controller');

// listar cursos
router.get('/cursos', cursoController.listarCursos);

// ver curso por id
router.get('/cursos/:id', cursoController.verCurso);
router.get('/inscribirse/:id',cursoController.inscribirse);
router.get('/contenido/:id', cursoController.mostrarContenidoCurso);
router.get('/modulo/:id/lecciones', cursoController.verLecciones);

//ver lecciones individuales
router.get('/leccion/:id', cursoController.verLeccion);
router.post('/leccion/:id/completar', cursoController.completarLeccion);

//Ver leecciones
router.get('/modulo/:id/lecciones', cursoController.verLecciones);

//eliminar leccion en vista lecciones
router.post('/leccion/:id/eliminar/:modulo', cursoController.eliminarLeccion);

//editar contenido de leccion en vista de lecciones
router.get('/leccion/:id/editar', cursoController.formEditarLeccion);
router.post('/leccion/:id/editar', cursoController.editarLeccion);



module.exports = router;