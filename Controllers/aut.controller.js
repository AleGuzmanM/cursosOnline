const Usuario = require('../Models/usuario.model');

const autController = {

    mostrarLogin(req, res) {
        res.render('login');
    },

    mostrarRegistro(req, res) {
        res.render('registro');
    },

    mostrarInicio(req, res) {
        res.render('inicio');
    },

    registrar(req, res) {

        const {
            nombre,
            apellido_p,
            apellido_m,
            correo,
            contraseña,
            confirmar
        } = req.body;

        if (contraseña !== confirmar) {
            return res.send('Las contraseñas no coinciden');
        }

        Usuario.crear({
            nombre,
            apellido_p,
            apellido_m,
            correo,
            contraseña,
            tipo_usuario: 'usuario'
        }, (err) => {

            if (err) {
                return res.send('Error al registrar');
            }

            res.redirect('/login');
        });
    },

    login(req, res) {

    const { correo, contraseña } = req.body;

    Usuario.buscarPorCorreoYPassword(
        correo,
        contraseña,
        (err, results) => {

            if (err) {
                return res.send('Error en login');
            }

            if (results.length > 0) {

                // Guardar usuario en sesión
                req.session.usuario = results[0];

                if (results[0].tipo_usuario === 'admin') {
                    return res.redirect('/admin');
                }

                return res.redirect('/inicio');
            }

            res.send('Correo o contraseña incorrectos');
        }
    );
}
};

module.exports = autController;