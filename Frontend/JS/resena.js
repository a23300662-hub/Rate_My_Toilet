const id = idDeLaUrl();
if (!id) window.location.href = 'principal.html';

const estrellas = document.querySelectorAll('#estrellas span');
const campoCalif = document.getElementById('calificacion');
const errorForm = document.getElementById('error-form');

document.getElementById('bano_id').value = id;

// Nombre del usuario en el formulario y en el encabezado
cargarUsuario().then((u) => {
    if (u) document.getElementById('nombre-usuario').textContent = u.nombre;
});

// Estrellas: al hacer clic se iluminan hasta la elegida
estrellas.forEach((estrella, i) => {
    estrella.addEventListener('click', () => {
        campoCalif.value = i + 1;
        estrellas.forEach((s, j) => s.classList.toggle('activa', j <= i));
        errorForm.textContent = '';
    });
});

// No deja publicar sin calificación
document.getElementById('form-resena').addEventListener('submit', (e) => {
    if (!campoCalif.value) {
        e.preventDefault();
        errorForm.textContent = 'Elige una calificación de 1 a 5 estrellas';
    }
});

document.getElementById('btn-cancelar').addEventListener('click', () => {
    window.location.href = `bano.html?id=${id}`;
});

document.getElementById('btn-fotos').addEventListener('click', () => {
    alert('Próximamente podrás agregar fotos y categorías.');
});

// Si el servidor rechazó la reseña
if (new URLSearchParams(window.location.search).get('error')) {
    errorForm.textContent = 'No se pudo publicar la reseña, intenta de nuevo';
}
