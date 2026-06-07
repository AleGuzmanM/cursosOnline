const Curso = require('../Models/curso.model');
const Modulo = require('../Models/modulo.model');
const Leccion = require('../Models/leccion.model');
const Progreso = require('../Models/progreso.model');


const cursoController = {

    listarCursos(req, res) {

    Curso.obtenerTodos((err, results) => {

        if (err) {
            return res.send('Error al cargar cursos');
        }

        res.render('cursos', {
            cursos: results,
            usuario: req.session.usuario 
        });

    });
},
    verCurso(req, res) {

    const id = req.params.id;

    // Buscar curso
    Curso.obtenerPorId(id, (err, cursoRes) => {

        if (err) return res.send('Error al cargar curso');

        if (cursoRes.length === 0) {
            return res.send('Curso no encontrado');
        }

        // Buscar módulos del curso
        Modulo.obtenerPorCurso(id, (err2, modulosRes) => {

            if (err2) return res.send('Error al cargar módulos');

            // Enviar todo a la vista
            res.render('curso', {
                curso: cursoRes[0],
                modulos: []
            });

        });

    });

},

inscribirse(req, res) {

    if (!req.session.usuario) {
        return res.redirect('/login');
    }

    // Si llegó aquí, sí inició sesión
    const idCurso = req.params.id;
        res.redirect(`/contenido/${idCurso}`);
    
},
//Contenido de cursos
mostrarContenidoCurso(req, res) {

    const idCurso = req.params.id;
    const idUsuario = req.session.usuario.id_usuario;

    Curso.obtenerPorId(idCurso, (err, cursoRes) => {

        if (err) return res.send('Error al cargar curso');

        Modulo.obtenerPorCurso(idCurso, (err2, modulosRes) => {

            if (err2) return res.send('Error al cargar módulos');

            // Total de lecciones del curso
            Leccion.contarLeccionesCurso(idCurso, (err3, totalRes) => {

                if (err3) return res.send('Error');

                // Lecciones completadas por el usuario
                Progreso.contarCompletadasCurso(
                    idUsuario,
                    idCurso,
                    (err4, completadasRes) => {

                        if (err4) return res.send('Error');

                        const total =
                            totalRes[0].total;

                        const completadas =
                            completadasRes[0].completadas;

                        const progreso =
                            total > 0
                            ? Math.round((completadas / total) * 100)
                            : 0;

                        res.render('contenidoCurso', {
                            curso: cursoRes[0],
                            modulos: modulosRes,
                            progreso,
                            usuario: req.session.usuario // nuevoo
                        });

                    }
                );

            });

        });

    });

},


verLecciones(req, res) {

    const idModulo = req.params.id;
    
    const usuario = req.session.usuario;

    Modulo.obtenerPorId(idModulo, (err, moduloRes) => {

        if (err) return res.send('Error módulo');
        if (!moduloRes.length) return res.send('Módulo no encontrado');

        Leccion.obtenerPorModulo(idModulo, (err2, leccionesRes) => {

            if (err2) return res.send('Error lecciones');

            const esAdmin = usuario && usuario.tipo_usuario === 'admin';

            res.render('lecciones', {
                modulo: moduloRes[0],
                lecciones: leccionesRes,
                usuario,
                esAdmin   
            });

        });

    });
},

verLeccion(req, res) {

    const idLeccion = req.params.id;
    const idUsuario = req.session.usuario.id_usuario;

    Leccion.obtenerPorId(idLeccion, (err, result) => {

        if (err) return res.send('Error lección');
        if (!result.length) return res.send('No existe');

        const leccion = result[0];

        Leccion.obtenerAnterior(
            leccion.id_modulo,
            leccion.orden_leccion,
            (err2, anterior) => {

                if (err2) return res.send("Error");

                const mostrarLeccion = () => {

                    Progreso.leccionCompletada(
                        idUsuario,
                        idLeccion,
                        (err4, estado) => {

                            if (err4) return res.send("Error");

                            const completada = estado.length > 0;

                            // Buscar siguiente lección
                            Leccion.obtenerSiguiente(
                                leccion.id_modulo,
                                leccion.orden_leccion,
                                (err5, siguiente) => {

                                    if (err5) return res.send("Error");

                                    res.render('leccion', {
                                        leccion,
                                        completada,
                                        siguienteLeccion: siguiente
                                    });

                                }
                            );

                        }
                    );

                };

                // Verificar si existe una lección anterior
                if (anterior.length > 0) {

                    Progreso.leccionCompletada(
                        idUsuario,
                        anterior[0].id_leccion,
                        (err3, ok) => {

                            if (err3) return res.send("Error");

                            if (ok.length === 0) {
                                return res.send("🔒 Completa la lección anterior");
                            }

                            mostrarLeccion();

                        }
                    );

                } else {

                    mostrarLeccion();

                }

            }
        );

    });

},


completarLeccion(req, res) {

    const idLeccion = req.params.id;
    const idUsuario = req.session.usuario.id_usuario;

    console.log(
        "Completando lección:",
        idLeccion,
        "usuario:",
        idUsuario
    );

    Progreso.marcarCompletada(idUsuario, idLeccion, (err) => {

        if (err) return res.send("Error");

        res.redirect(req.get('Referer') || '/cursos');
    });

    console.log("Lección completada:", idLeccion, "usuario:", idUsuario);
},

//mostrar formulario
mostrarFormularioCrear(req, res) {
    if (!req.session.usuario || req.session.usuario.tipo_usuario !== 'admin') {
        return res.redirect('/inicio');
    }

    res.render('crearCurso', {
        usuario: req.session.usuario
    });
},


//eliminar leccion en la vista lecciones
eliminarLeccion(req, res) {

    if (!req.session.usuario || req.session.usuario.tipo_usuario !== 'admin') {
        return res.redirect('/inicio');
    }

    const idLeccion = req.params.id;
    const idModulo = req.params.modulo;

    Leccion.eliminar(idLeccion, (err) => {

        if (err) return res.send("Error al eliminar lección");

        // regresar a la vista de lecciones del módulo
        res.redirect(`/modulo/${idModulo}/lecciones`);
    });
},

//mostrar formulario editar en admin lecciones
formEditarLeccion(req, res) {

    const id = req.params.id;

    Leccion.obtenerPorId(id, (err, result) => {

        if (err) return res.send("Error");

        if (!result.length) return res.send("No existe la lección");

        res.render('editarLeccion', {
            leccion: result[0],
            usuario: req.session.usuario
        });

    });
},

//guardar cambios
editarLeccion(req, res) {

    const id = req.params.id;
    const { titulo, contenido, orden_leccion } = req.body;

    Leccion.actualizar(id, titulo, contenido, orden_leccion, (err) => {

        if (err) return res.send("Error al actualizar");

        res.redirect(`/leccion/${id}`);
    });
}

};

module.exports = cursoController;