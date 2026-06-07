const conexion = require('../Config/bd');

const Leccion = {

    obtenerPorId(id, callback) {
    const sql = `
        SELECT l.*, m.id_modulo, m.id_curso
        FROM lecciones l
        JOIN modulos m ON l.id_modulo = m.id_modulo
        WHERE l.id_leccion = ?
    `;
    conexion.query(sql, [id], callback);
},

    obtenerPorModulo(idModulo, callback) {
        const sql = `
            SELECT *
            FROM lecciones
            WHERE id_modulo = ?
            ORDER BY orden_leccion ASC
        `;
        conexion.query(sql, [idModulo], callback);
    },

    
    obtenerAnterior(idModulo, orden, callback) {
        const sql = `
            SELECT *
            FROM lecciones
            WHERE id_modulo = ?
            AND orden_leccion < ?
            ORDER BY orden_leccion DESC
            LIMIT 1
        `;
        conexion.query(sql, [idModulo, orden], callback);
    },

    obtenerSiguiente(idModulo, orden, callback) {
    const sql = `
        SELECT *
        FROM lecciones
        WHERE id_modulo = ?
        AND orden_leccion > ?
        ORDER BY orden_leccion ASC
        LIMIT 1
    `;
    conexion.query(sql, [idModulo, orden], callback);
},

    //contar las lecciones del curso
    contarLeccionesCurso(idCurso, callback) {

    const sql = `
        SELECT COUNT(*) AS total
        FROM lecciones l
        JOIN modulos m ON l.id_modulo = m.id_modulo
        WHERE m.id_curso = ?
    `;

    conexion.query(sql, [idCurso], callback);
},

//crear lecciones
crear(id_modulo, titulo, contenido, orden_leccion, callback) {
        const sql = `
            INSERT INTO lecciones (id_modulo, titulo, contenido, orden_leccion)
            VALUES (?, ?, ?, ?)
        `;

        conexion.query(sql, [id_modulo, titulo, contenido, orden_leccion], callback);
    },

//eliminar leccion en vista lecciones
eliminar(id, callback) {
    const sql = "DELETE FROM lecciones WHERE id_leccion = ?";
    conexion.query(sql, [id], callback);
},

//actualizar contenido de leccion en vista de lecciones
actualizar(id, titulo, contenido, orden_leccion, callback) {
    const sql = `
        UPDATE lecciones
        SET titulo = ?, contenido = ?, orden_leccion = ?
        WHERE id_leccion = ?
    `;

    conexion.query(sql, [titulo, contenido, orden_leccion, id], callback);
}




};

module.exports = Leccion;