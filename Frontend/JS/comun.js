// Funciones compartidas por principal, bano y nueva-resena

// Evita que un texto de la base de datos se interprete como HTML
function esc(texto) {
    return String(texto ?? '').replace(/[&<>"']/g, (c) => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}

// fetch que manda al login si no hay sesión (401) y devuelve el JSON
async function pedir(url, opciones) {
    const r = await fetch(url, opciones);
    if (r.status === 401) {
        window.location.href = 'iniciarSe.html?error=sesion';
        return null;
    }
    if (!r.ok) throw new Error(await r.text());
    return r.json();
}

// Pone el nombre del usuario en el encabezado y lo devuelve
async function cargarUsuario() {
    const usuario = await pedir('/api/yo');
    if (usuario) {
        const el = document.getElementById('usuario');
        if (el) el.textContent = usuario.nombre;
    }
    return usuario;
}

// Lee ?id=3 de la URL
function idDeLaUrl() {
    return new URLSearchParams(window.location.search).get('id');
}
