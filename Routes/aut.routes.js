const express = require('express');
const router = express.Router();
const autController = require('../Controllers/aut.controller');

router.get('/login', autController.mostrarLogin);
router.get('/registro', autController.mostrarRegistro);
router.get('/inicio', autController.mostrarInicio);

router.post('/registro', autController.registrar);
router.post('/login', autController.login);


// Cerrar sesión
router.get('/logout', (req, res) => {

    req.session.destroy((err) => {

        if (err) {
            return res.send('Error al cerrar sesión');
        }

        res.redirect('/inicio');
    });

});

module.exports = router;