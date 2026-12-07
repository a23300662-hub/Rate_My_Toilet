// Consultas SQL de Rate My Toilet (usuarios, baños y reseñas)
const db = require('../Config/db');

// ---------- Usuarios ----------
async function buscarPorNombre(nombre) {
    const [filas] = await db.execute('SELECT * FROM usuarios WHERE nombre = ?', [nombre]);
    return filas[0];
}

async function crearUsuario(nombre, password) {
    const [r] = await db.execute(
        'INSERT INTO usuarios (nombre, password) VALUES (?, ?)', [nombre, password]);
    return r.insertId;
}

// ---------- Baños ----------
async function obtenerBanos() {
    const [filas] = await db.execute(`
        SELECT b.id, b.nombre, b.descripcion, b.latitud, b.longitud, b.imagen,
               ROUND(AVG(r.calificacion), 1) AS promedio
        FROM banos b
        LEFT JOIN resenas r ON r.bano_id = b.id
        GROUP BY b.id
        ORDER BY b.id`);
    return filas;
}

async function obtenerBano(id) {
    const [filas] = await db.execute(`
        SELECT b.id, b.nombre, b.descripcion, b.latitud, b.longitud, b.imagen,
               ROUND(AVG(r.calificacion), 1) AS promedio
        FROM banos b
        LEFT JOIN resenas r ON r.bano_id = b.id
        WHERE b.id = ?
        GROUP BY b.id`, [id]);
    return filas[0];
}

async function crearBano(nombre, descripcion, latitud, longitud) {
    const [r] = await db.execute(
        'INSERT INTO banos (nombre, descripcion, latitud, longitud) VALUES (?, ?, ?, ?)',
        [nombre, descripcion, latitud, longitud]);
    return r.insertId;
}

// ---------- Reseñas ----------
async function obtenerResenas(banoId) {
    const [filas] = await db.execute(`
        SELECT r.id, r.calificacion, r.texto, r.fecha, u.nombre AS usuario
        FROM resenas r
        JOIN usuarios u ON u.id = r.usuario_id
        WHERE r.bano_id = ?
        ORDER BY r.fecha DESC, r.id DESC`, [banoId]);
    return filas;
}

async function crearResena(banoId, usuarioId, calificacion, texto) {
    await db.execute(
        'INSERT INTO resenas (bano_id, usuario_id, calificacion, texto) VALUES (?, ?, ?, ?)',
        [banoId, usuarioId, calificacion, texto]);
}

module.exports = {
    buscarPorNombre, crearUsuario,
    obtenerBanos, obtenerBano, crearBano,
    obtenerResenas, crearResena
};
