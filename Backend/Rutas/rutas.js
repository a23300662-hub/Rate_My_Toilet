// Decide qué función atiende cada dirección
const express = require('express');
const router = express.Router();
const c = require('../Controladores/controlador');

// Formularios de registro e inicio de sesión
router.post('/registro', c.registrar);
router.post('/login', c.iniciarSesion);

// API (cada controlador revisa la sesión)
router.get('/api/yo', c.quienSoy);
router.get('/api/banos', c.listarBanos);
router.post('/api/banos', c.agregarBano);
router.get('/api/banos/:id', c.verBano);
router.get('/api/banos/:id/resenas', c.listarResenas);
router.post('/api/resenas', c.publicarResena);

module.exports = router;
