//Conexxion de la base de datos
const mysql = require('mysql2');

//configuracion de la conexion
const conexion = mysql.createConnection({
    host: 'localhost',
    port: 3307, 
    user: 'root',
    password: 'ale123',
    database: 'curso'
});

//conexion y validacion 
conexion.connect((err) => {
    if (err) {
        console.log('Error de conexión:', err);
        return;
    }

    console.log('Conectado a MySQL');
});

module.exports = conexion;