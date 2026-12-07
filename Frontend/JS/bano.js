const id = idDeLaUrl();
if (!id) window.location.href = 'principal.html';

document.getElementById('btn-resena').href = `nueva-resena.html?id=${id}`;

async function cargar() {
    await cargarUsuario();

    const bano = await pedir(`/api/banos/${id}`);
    const resenas = await pedir(`/api/banos/${id}/resenas`);
    if (!bano || !resenas) return;

    document.title = `${bano.nombre} - Rate My Toilet`;
    document.getElementById('nombre-bano').textContent = bano.nombre;
    document.getElementById('descripcion').textContent = bano.descripcion || '';
    document.getElementById('promedio').textContent = bano.promedio ? `${bano.promedio} ★` : 'Sin reseñas';
    if (bano.imagen) document.getElementById('imagen').src = 'CSS/IMG/' + bano.imagen;

    const contenedor = document.getElementById('resenas');
    if (!resenas.length) {
        contenedor.innerHTML = '<p class="sin-resenas">Aún no hay reseñas. ¡Sé el primero!</p>';
        return;
    }

    contenedor.innerHTML = resenas.map((r) => `
        <article class="resena">
            <div class="autor">
                <img class="avatar" src="CSS/avatar.svg" alt="">
                <div>
                    <span>${esc(r.usuario)}</span><br>
                    <span class="nota">${esc(r.calificacion)} ★</span>
                    <small>${new Date(r.fecha).toLocaleDateString('es-MX')}</small>
                </div>
            </div>
            <p>${esc(r.texto)}</p>
            <div class="acciones">
                <button type="button" class="util">♡ Resultó útil</button>
                <button type="button" class="reportar">⚠ Reportar</button>
            </div>
        </article>`).join('');

    // Botones de cada reseña (por ahora solo visuales)
    contenedor.querySelectorAll('.util').forEach((b) => b.addEventListener('click', () => {
        const activo = b.textContent.startsWith('♥');
        b.textContent = activo ? '♡ Resultó útil' : '♥ Resultó útil';
    }));
    contenedor.querySelectorAll('.reportar').forEach((b) => b.addEventListener('click', () => {
        alert('Gracias, revisaremos esta reseña.');
    }));
}

cargar().catch((e) => {
    console.error(e);
    document.getElementById('nombre-bano').textContent = 'No se encontró el baño';
});
