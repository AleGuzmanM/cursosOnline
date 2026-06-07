const express = require('express');
const router = express.Router();

const adminController = require('../Controllers/admin.controller');

router.get('/', adminController.mostrarAdmin);

//ruta admin para ver curso
router.get('/curso/:id', adminController.verCursoAdmin);

//ruta admin para crear curso
router.post('/curso/crear', adminController.crearCurso);

router.get('/crear-curso', adminController.formCrearCurso);

router.get('/curso/:id/modulos', adminController.formCrearModulos);
router.post('/modulo/crear', adminController.crearModulo);

router.get('/curso/:id/lecciones', adminController.formCrearLecciones);
router.post('/leccion/crear', adminController.crearLeccion);

router.get('/modulo/:id/lecciones', adminController.formCrearLecciones);

//eliminar curso
router.post('/curso/:id/eliminar', adminController.eliminarCurso);

//agregar lecciones
router.get('/modulo/:id/agregar-leccion',adminController.formAgregarLeccion);

//ruta para guardar leccion
router.post('/modulo/agregar-leccion',adminController.agregarLeccion);

//editar curso
router.post('/curso/:id/editar', adminController.editarCurso);
router.get('/curso/:id/editar', adminController.formEditarCurso);


module.exports = router;

