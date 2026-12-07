// Valida los datos, revisa la sesión y decide qué responder
const modelo = require('../Modelo/modelo');

// ---------- Registro y login (formularios HTML) ----------
async function registrar(req, res) {
    try {
        const nombre = (req.body.nombre || '').trim();
        const password = (req.body.password || '').trim();
        if (!nombre || !password) return res.redirect('/index.html?error=vacio');

        if (await modelo.buscarPorNombre(nombre)) {
            return res.redirect('/index.html?error=existe');
        }
        const id = await modelo.crearUsuario(nombre, password);
        req.session.usuario = { id, nombre };
        res.redirect('/principal.html');
    } catch (error) {
        console.error('Error al registrar:', error);
        res.redirect('/index.html?error=servidor');
    }
}

async function iniciarSesion(req, res) {
    try {
        const nombre = (req.body.nombre || '').trim();
        const password = (req.body.password || '').trim();
        if (!nombre || !password) return res.redirect('/iniciarSe.html?error=vacio');

        const usuario = await modelo.buscarPorNombre(nombre);
        // Un solo mensaje para "no existe" y "contraseña incorrecta"
        if (!usuario || usuario.password !== password) {
            return res.redirect('/iniciarSe.html?error=credenciales');
        }
        req.session.usuario = { id: usuario.id, nombre: usuario.nombre };
        res.redirect('/principal.html');
    } catch (error) {
        console.error('Error al iniciar sesión:', error);
        res.redirect('/iniciarSe.html?error=servidor');
    }
}

// Sin sesión se responde 401 en texto; el front lo detecta y manda al login con el aviso.
function quienSoy(req, res) {
    if (!req.session.usuario) return res.status(401).send('No autorizado');
    res.json(req.session.usuario);
}

async function listarBanos(req, res) {
    try {
        if (!req.session.usuario) return res.status(401).send('No autorizado');
        res.json(await modelo.obtenerBanos());
    } catch (error) {
        console.error('Error al consultar los baños:', error);
        res.status(500).send('Error al consultar los baños');
    }
}

async function verBano(req, res) {
    try {
        if (!req.session.usuario) return res.status(401).send('No autorizado');
        const bano = await modelo.obtenerBano(req.params.id);
        if (!bano) return res.status(404).send('Baño no encontrado');
        res.json(bano);
    } catch (error) {
        console.error('Error al consultar el baño:', error);
        res.status(500).send('Error al consultar el baño');
    }
}

async function agregarBano(req, res) {
    try {
        if (!req.session.usuario) return res.status(401).send('No autorizado');

        const nombre = (req.body.nombre || '').trim();
        const descripcion = (req.body.descripcion || '').trim();
        const latitud = Number(req.body.latitud);
        const longitud = Number(req.body.longitud);

        if (!nombre || Number.isNaN(latitud) || Number.isNaN(longitud)) {
            return res.status(400).send('Datos incompletos');
        }
        const id = await modelo.crearBano(nombre, descripcion, latitud, longitud);
        res.status(201).json({ id });
    } catch (error) {
        console.error('Error al agregar el baño:', error);
        res.status(500).send('Error al agregar el baño');
    }
}

async function listarResenas(req, res) {
    try {
        if (!req.session.usuario) return res.status(401).send('No autorizado');
        res.json(await modelo.obtenerResenas(req.params.id));
    } catch (error) {
        console.error('Error al consultar las reseñas:', error);
        res.status(500).send('Error al consultar las reseñas');
    }
}

// Formulario de nueva reseña: guarda y regresa al detalle del baño.
// Es un formulario HTML, así que los errores se resuelven con redirect y mensaje en pantalla.
async function publicarResena(req, res) {
    if (!req.session.usuario) return res.redirect('/iniciarSe.html?error=sesion');

    const banoId = Number(req.body.bano_id);
    const calificacion = Number(req.body.calificacion);
    const texto = (req.body.resena || '').trim();

    if (!banoId || calificacion < 1 || calificacion > 5) {
        return res.redirect(`/nueva-resena.html?id=${banoId || ''}&error=1`);
    }
    try {
        await modelo.crearResena(banoId, req.session.usuario.id, calificacion, texto);
        res.redirect(`/bano.html?id=${banoId}`);
    } catch (error) {
        console.error('Error al publicar la reseña:', error);
        res.redirect(`/nueva-resena.html?id=${banoId}&error=1`);
    }
}

module.exports = {
    registrar, iniciarSesion,
    quienSoy, listarBanos, verBano, agregarBano, listarResenas, publicarResena
};
