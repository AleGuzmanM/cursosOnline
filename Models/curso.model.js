const conexion = require('../Config/bd');

const Curso = {

    obtenerTodos(callback) {
        const sql = "SELECT * FROM cursos";
        conexion.query(sql, callback);
    },

    obtenerPorId(id, callback) {
        const sql = "SELECT * FROM cursos WHERE id_curso = ?";
        conexion.query(sql, [id], callback);
    },

    //modelo para crear curso
    crear(titulo, descripcion, callback) {
    const sql = "INSERT INTO cursos (titulo, descripcion) VALUES (?, ?)";
    conexion.query(sql, [titulo, descripcion], callback);
},

//eliminar curso
eliminar(id, callback) {

    const sql = 'DELETE FROM cursos WHERE id_curso = ?';

    conexion.query(sql, [id], callback);
},

// editar curso
editar(id, titulo, descripcion, callback) {
    const sql = `
        UPDATE cursos
        SET titulo = ?, descripcion = ?
        WHERE id_curso = ?
    `;

    conexion.query(sql, [titulo, descripcion, id], callback);
}

};

module.exports = Curso;