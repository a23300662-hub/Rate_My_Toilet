let banos = [];
let minimo = 0;            // filtro de calificación mínima
let modoAgregar = false;   // true = el siguiente clic en el mapa agrega un baño
const capaMarcadores = L.layerGroup();

const lista = document.getElementById('lista');
const buscar = document.getElementById('buscar');
const filtroCalif = document.getElementById('filtro-calif');
const chips = document.getElementById('chips');
const btnAgregar = document.getElementById('btn-agregar');
const btnReportar = document.getElementById('btn-reportar');

// Mapa oscuro centrado en Guadalajara
const mapa = L.map('mapa').setView([20.6597, -103.3496], 12);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
}).addTo(mapa);
capaMarcadores.addTo(mapa);
window.addEventListener('load', () => mapa.invalidateSize());

function filtrados() {
    const texto = buscar.value.trim().toLowerCase();
    return banos.filter((b) =>
        b.nombre.toLowerCase().includes(texto) && Number(b.promedio || 0) >= minimo
    );
}

function dibujar() {
    const visibles = filtrados();

    // Tarjetas
    lista.innerHTML = visibles.length ? '' : '<p class="vacio">No hay baños que coincidan.</p>';
    visibles.forEach((b) => {
        const tarjeta = document.createElement('article');
        tarjeta.className = 'tarjeta';
        tarjeta.innerHTML = `
            <img src="${b.imagen ? 'CSS/IMG/' + esc(b.imagen) : 'CSS/paisaje.svg'}" alt="">
            <h3>${esc(b.nombre)}</h3>
            <span class="calif">${b.promedio ? esc(b.promedio) + ' ★' : 'Sin reseñas'}</span>
            <p>${esc(b.descripcion)}</p>
            <a class="btn-azul" href="bano.html?id=${b.id}">Ver reseñas</a>`;
        // Clic en la tarjeta (no en el botón): centra el mapa en ese baño
        tarjeta.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            mapa.setView([b.latitud, b.longitud], 16);
        });
        lista.appendChild(tarjeta);
    });

    // Marcadores
    capaMarcadores.clearLayers();
    visibles.forEach((b) => {
        L.marker([b.latitud, b.longitud])
            .bindPopup(`<b>${esc(b.nombre)}</b><br><a href="bano.html?id=${b.id}">Ver reseñas</a>`)
            .addTo(capaMarcadores);
    });

    dibujarChips();
}

function dibujarChips() {
    chips.innerHTML = '';
    if (minimo > 0) {
        const chip = document.createElement('span');
        chip.className = 'chip';
        chip.innerHTML = `${minimo} ★ o más <button type="button">✖</button>`;
        chip.querySelector('button').addEventListener('click', () => {
            minimo = 0;
            filtroCalif.value = '0';
            dibujar();
        });
        chips.appendChild(chip);
    }
    if (modoAgregar) {
        chips.insertAdjacentHTML('beforeend',
            '<span class="chip aviso">Haz clic en el mapa para ubicar el baño</span>');
    }
}

buscar.addEventListener('input', dibujar);
filtroCalif.addEventListener('change', () => {
    minimo = Number(filtroCalif.value);
    dibujar();
});

// Botón "+": activa el modo agregar
btnAgregar.addEventListener('click', () => {
    modoAgregar = !modoAgregar;
    btnAgregar.classList.toggle('activo', modoAgregar);
    dibujarChips();
});

btnReportar.addEventListener('click', () => {
    alert('Próximamente podrás reportar problemas.');
});

// Clic en el mapa en modo agregar: pide los datos y los manda al servidor
mapa.on('click', async (e) => {
    if (!modoAgregar) return;

    const nombre = prompt('Nombre del baño:');
    if (!nombre || !nombre.trim()) return;
    const descripcion = prompt('Descripción (opcional):') || '';

    try {
        await pedir('/api/banos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                nombre, descripcion,
                latitud: e.latlng.lat, longitud: e.latlng.lng
            })
        });
        modoAgregar = false;
        btnAgregar.classList.remove('activo');
        await cargarBanos();
    } catch (error) {
        alert('No se pudo agregar el baño');
        console.error(error);
    }
});

async function cargarBanos() {
    try {
        const datos = await pedir('/api/banos');
        if (!datos) return;
        banos = datos;
        dibujar();
    } catch (error) {
        console.error(error);
        lista.innerHTML = '<p class="vacio">No se pudieron cargar los baños, intenta más tarde.</p>';
    }
}

cargarUsuario();
cargarBanos();
