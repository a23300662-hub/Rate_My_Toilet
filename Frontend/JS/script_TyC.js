const btn = document.getElementById('mibot');       // página de términos: regresar
const regis = document.getElementById('registro');  // página de login: ir a registro
const sesi = document.getElementById('sesion');     // página de registro: ir a login

btn?.addEventListener('click', () => {
    window.history.back();
});

regis?.addEventListener('click', () => {
    window.location.href = 'index.html';
});

sesi?.addEventListener('click', () => {
    window.location.href = 'iniciarSe.html';
});

// Mensajes que manda el servidor en la URL (?error=...)
const mensajes = {
    vacio: 'Llena todos los campos',
    credenciales: 'Usuario o contraseña incorrectos',
    existe: 'Ese usuario ya existe',
    servidor: 'Error del servidor, intenta de nuevo',
    sesion: 'Inicia sesión para entrar al sitio'
};

const params = new URLSearchParams(window.location.search);
const mensaje = document.getElementById('mensaje');

if (mensaje) {
    if (params.get('error')) {
        mensaje.textContent = mensajes[params.get('error')] || 'Ocurrió un error';
    } else if (params.get('logout') === 'ok') {
        mensaje.textContent = 'Sesión cerrada';
    }
}
