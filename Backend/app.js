require('dotenv').config();

const express = require('express');
const session = require('express-session');
const crypto = require('node:crypto');
const path = require('path');
const rutas = require('./Rutas/rutas');

const app = express();

// Leer formularios HTML (req.body) y JSON (fetch)
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Sesión (cookie "sesion.sid", dura 30 minutos)
app.use(session({
    name: 'sesion.sid',
    secret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,   // el JS del navegador no puede leer la cookie
        secure: false,    // false = funciona con http (local)
        sameSite: 'lax',
        maxAge: 1000 * 60 * 30
    }
}));

// Sirve los HTML, CSS, JS e imágenes de la carpeta Frontend
app.use(express.static(path.join(__dirname, '..', 'Frontend')));

// Rutas de la aplicación
app.use(rutas);

// Cerrar sesión
app.post('/logout', (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).send('No se pudo cerrar sesión');
        }
        res.clearCookie('sesion.sid', { 
            path: '/',
            sameSite: 'lax',
            secure: false 
        });
        res.redirect('/iniciarSe.html?logout=ok');
    });
});

const PUERTO = process.env.PORT || 4000;
app.listen(PUERTO, () => console.log(`Servidor en http://localhost:${PUERTO}/index.html`));
