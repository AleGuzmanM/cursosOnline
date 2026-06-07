const conexion = require('../Config/bd');

const Progreso = {

    marcarCompletada(idUsuario, idLeccion, callback) {
    const sql = `
        INSERT INTO progreso
        (id_usuario, id_leccion, completada, fecha_completada)
        VALUES (?, ?, 1, NOW())
        ON DUPLICATE KEY UPDATE
        completada = 1,
        fecha_completada = NOW()
    `;

    conexion.query(sql, [idUsuario, idLeccion], callback);
},

    leccionCompletada(idUsuario, idLeccion, callback) {
        const sql = `
            SELECT *
            FROM progreso
            WHERE id_usuario = ?
            AND id_leccion = ?
            AND completada = 1
        `;
        conexion.query(sql, [idUsuario, idLeccion], callback);
    },

    //mostrar las lecciones completadas por el usuario
    contarCompletadasCurso(idUsuario, idCurso, callback) {

    const sql = `
        SELECT COUNT(*) AS completadas
        FROM progreso p
        JOIN lecciones l ON p.id_leccion = l.id_leccion
        JOIN modulos m ON l.id_modulo = m.id_modulo
        WHERE p.id_usuario = ?
        AND p.completada = 1
        AND m.id_curso = ?
    `;

    conexion.query(sql, [idUsuario, idCurso], callback);
}

};

module.exports = Progreso;