const conexion = require('../Config/bd');

const Usuario = {

    crear(datos, callback) {
        const sql = `
            INSERT INTO usuarios
            (nombre, apellido_p, apellido_m, correo, contraseña, tipo_usuario)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        conexion.query(
            sql,
            [
                datos.nombre,
                datos.apellido_p,
                datos.apellido_m,
                datos.correo,
                datos.contraseña,
                datos.tipo_usuario
            ],
            callback
        );
    },

    buscarPorCorreoYPassword(correo, contraseña, callback) {
        const sql = `
            SELECT *
            FROM usuarios
            WHERE correo = ? AND contraseña = ?
        `;

        conexion.query(sql, [correo, contraseña], callback);
    }

};

module.exports = Usuario;