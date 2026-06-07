//dependencias del servidor
const express = require('express');
const path = require('path');
const session = require('express-session');

const app = express();

// Configuración EJS
//vistas dinámicas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'Views'));

// Archivos public
app.use(express.static(path.join(__dirname, 'Public')));

// Formularios
//recibe datos de los formularios
app.use(express.urlencoded({ extended: true }));

// Sesión
// middleware que permite manejar sesiones de usuario en la aplicación.
app.use(session({
    secret: 'mi_secreto',
    resave: false,
    saveUninitialized: false
}));

// Middleware global
app.use((req, res, next) => {
    res.locals.usuario = req.session.usuario;
    next();
});

// RUTAS
const autRoutes = require('./Routes/aut.routes');
const cursoRoutes = require('./Routes/curso.routes');
const adminRoutes = require('./Routes/admin.routes');

//asignar rutas al servidor
app.use('/', autRoutes);
app.use('/', cursoRoutes);
app.use('/admin', adminRoutes); 

// Ruta principal
// Redirige automáticamente al login cuando se entra al sistema.
app.get('/', (req, res) => {
    res.redirect('/login');
});

// inicio del servidor
app.listen(4000, () => {
    console.log('Servidor corriendo en http://localhost:4000');
});