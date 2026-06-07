//importar modelos
const Curso = require('../Models/curso.model');
const Modulo = require('../Models/modulo.model');
const Leccion = require('../Models/leccion.model');

//funciones del sistema
const adminController = {

    //muestra todos los cursos del panel principal
    mostrarAdmin(req, res) {
    if (!req.session.usuario) {
        return res.redirect('/login');
    }

    if (req.session.usuario.tipo_usuario !== 'admin') {
        return res.redirect('/inicio');
    }

    Curso.obtenerTodos((err, cursos) => {
        if (err) return res.send('Error');
        res.render('admin', {
            usuario: req.session.usuario,
            cursos: cursos || []
        });
    });
},

//ADMIN ver cursos
//muestra el curso con sus modulos
verCursoAdmin(req, res) {
    const id = req.params.id;
    Curso.obtenerPorId(id, (err, cursoRes) => {
        if (err) return res.send('Error curso');

        Modulo.obtenerPorCurso(id, (err2, modulosRes) => {
            if (err2) return res.send('Error módulos');

            res.render('contenidoCursoAdmin', {
                usuario: req.session.usuario,
                curso: cursoRes[0],   
                modulos: modulosRes   
            });

        });

    });
},
//crear curso y guardar en la bd
crearCurso(req, res) {
    const { titulo, descripcion } = req.body;
    Curso.crear(titulo, descripcion, (err, result) => {
        if (err) return res.send("Error");
        const idCurso = result.insertId;
        res.redirect(`/admin/curso/${idCurso}/modulos`);
    });
},


//mostrar formulario de crear curso
formCrearCurso(req, res) {
    if (!req.session.usuario || req.session.usuario.tipo_usuario !== 'admin') {
        return res.redirect('/login');
    }

    res.render('crearCurso', {
        usuario: req.session.usuario
    });
},
//formulario crear modulos
formCrearModulos(req, res) {
    if (!req.session.usuario || req.session.usuario.tipo_usuario !== 'admin') {
        return res.redirect('/login');
    }

    const idCurso = req.params.id;
    Modulo.obtenerPorCurso(idCurso, (err, modulos) => {

        res.render('crearModulos', {
            usuario: req.session.usuario,
            id_curso: idCurso,
            modulos: modulos || []   
        });

    });
},

crearModulo(req, res) {

    const { id_curso, titulo, descripcion, orden_modulo } = req.body;
    Modulo.crear(id_curso, titulo, descripcion, orden_modulo, (err) => {
        if (err) return res.send("Error módulo");

        // regresar a módulos del mismo curso
        res.redirect(`/admin/curso/${id_curso}/modulos`);
    });
},

//formulario lecciones
formCrearLecciones(req, res) {

    if (!req.session.usuario || req.session.usuario.tipo_usuario !== 'admin') {
        return res.redirect('/login');
    }

    const idModulo = req.params.id;

    res.render('crearLecciones', {
        usuario: req.session.usuario,
        id_modulo: idModulo
    });
},

//crear leccion
crearLeccion(req, res) {

    const { id_modulo, titulo, contenido, orden_leccion } = req.body;

    Leccion.crear(id_modulo, titulo, contenido, orden_leccion, (err) => {
        if (err) return res.send("Error lección");
        res.redirect(`/admin/modulo/${id_modulo}/lecciones`);
    });
},

//eliminar curso
eliminarCurso(req, res) {

    const id = req.params.id;

    Modulo.eliminarPorCurso(id, () => {

        Curso.eliminar(id, (err) => {
            if (err) return res.send("Error");

            res.redirect('/admin');
        });

    });
},

//mostrar formulario para agregar leccion
formAgregarLeccion(req, res) {

    if (!req.session.usuario ||
        req.session.usuario.tipo_usuario !== 'admin') {
        return res.redirect('/login');
    }

    res.render('agregarLecciones', {
        usuario: req.session.usuario,
        id_modulo: req.params.id
    });
},

//guardar leccion
agregarLeccion(req, res) {
//recibe datos del formulario
    const {
        id_modulo,
        titulo,
        contenido,
        orden_leccion
    } = req.body;

    console.log("ID MODULO:", id_modulo);
    //guarda la lecion en la base

    Leccion.crear(
        id_modulo,
        titulo,
        contenido,
        orden_leccion,
        (err) => {

            if (err) {
                console.log(err);
                return res.send('Error al crear lección');
            }
            console.log("Lección creada");
            res.redirect(`/modulo/${id_modulo}/lecciones`);
        }
    );
},

//editar curso
editarCurso(req, res) {

    const id = req.params.id;
    const { titulo, descripcion } = req.body;
    // Llama al modelo Curso para actualizar un curso en la base de datos
    Curso.editar(id, titulo, descripcion, (err) => {

        if (err) return res.send("Error al actualizar curso");

        res.redirect('/admin');
    });
},

//editar curso en vista de admin
//muestra el formulario
formEditarCurso(req, res) {

    const id = req.params.id;

    Curso.obtenerPorId(id, (err, result) => {

        if (err) return res.send("Error");

        if (!result.length) return res.send("Curso no encontrado");

        res.render('editarCurso', {
            curso: result[0],
            usuario: req.session.usuario
        });

    });
}

};
// Exporta el controlador para usarlo en rutas
module.exports = adminController;