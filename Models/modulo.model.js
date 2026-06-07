const conexion = require('../Config/bd');

const Modulo = {

    obtenerPorCurso(idCurso, callback) {
        const sql = `
            SELECT *
            FROM modulos
            WHERE id_curso = ?
            ORDER BY orden_modulo ASC
        `;

        conexion.query(sql, [idCurso], callback);
    },

    obtenerPorId(id, callback) {
    const sql = `
        SELECT m.*, c.id_curso
        FROM modulos m
        JOIN cursos c ON m.id_curso = c.id_curso
        WHERE m.id_modulo = ?
    `;
    conexion.query(sql, [id], callback);
},

crear(id_curso, titulo, descripcion, orden_modulo, callback) {
        const sql = `
            INSERT INTO modulos (id_curso, titulo, descripcion, orden_modulo)
            VALUES (?, ?, ?, ?)
        `;

        conexion.query(sql, [id_curso, titulo, descripcion, orden_modulo], callback);
    },

    eliminarPorCurso(idCurso, callback) {

    const sql = `
        DELETE FROM modulos
        WHERE id_curso = ?
    `;

    conexion.query(sql, [idCurso], callback);
}


};

module.exports = Modulo;