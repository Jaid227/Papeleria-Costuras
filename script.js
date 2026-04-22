// ------------------------------
// Datos de productos (papelería)
// ------------------------------
const productos = [
    { nombre: "Cuadernos Profesionales", icono: "fa-book", desc: "Espiral, cosidos, rayados." },
    { nombre: "Bolígrafos Gel", icono: "fa-pen", desc: "10 colores disponibles." },
    { nombre: "Mochilas y Morrales", icono: "fa-bag-shopping", desc: "Resistentes y escolares." },
    { nombre: "Colores y Pinturas", icono: "fa-palette", desc: "Acuarelas, crayones, plumones." },
    { nombre: "Papel de Regalo", icono: "fa-gift", desc: "Diseños únicos y listones." },
    { nombre: "Carpetas y Folders", icono: "fa-folder-open", desc: "Plástico y cartón." },
    { nombre: "Tijeras Escolares", icono: "fa-scissors", desc: "Punta roma y profesional." },
    { nombre: "Marcadores Permanentes", icono: "fa-marker", desc: "Para pizarrón y manualidades." },
    { nombre: "Organizadores de Escritorio", icono: "fa-cubes", desc: "Plástico y madera." },
    { nombre: "Cintas Adhesivas", icono: "fa-tape", desc: "Masking, diurex, doble cara." }
];

// Datos de trabajos realizados (costura)
// IMPORTANTE: Cambia estos nombres por los de tus imágenes reales
const trabajos = [
    { img: "imagenes/prenda1.jpeg", desc: "Se le coloco un cierre" },
    { img: "imagenes/prenda2.jpeg", desc: "Se le hizo un aumento en los costados en forma de v" },
    { img: "imagenes/prenda3.jpeg", desc: "Se hizo una gorra para mesero y que le coloco una bolsa a la camisa" },
    { img: "imagenes/prenda4.jpeg", desc: "Se hizo más corto el vestido y se le hizo un dobladillo finito" },
    { img: "imagenes/cortinas_living.jpg", desc: "" },
    { img: "imagenes/disfraz_carnaval.jpg", desc: "" }
];

// Cargar productos en el grid de la pantalla principal
function cargarProductos() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    grid.innerHTML = '';
    productos.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <i class="fas ${prod.icono}"></i>
            <h3>${prod.nombre}</h3>
            <p>${prod.desc}</p>
        `;
        grid.appendChild(card);
    });
}

// Cargar galería de trabajos de costura
function cargarTrabajos() {
    const gallery = document.getElementById('gallery');
    if (!gallery) return;
    gallery.innerHTML = '';
    trabajos.forEach(trabajo => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `
            <img src="${trabajo.img}" alt="Trabajo de costura" onerror="this.src='https://placehold.co/400x300?text=Imagen+no+disponible'">
            <div class="desc">
                <p><i class="fas fa-thread"></i> ${trabajo.desc}</p>
            </div>
        `;
        
        // Agregar evento de clic para abrir la imagen en pantalla completa
        const imgElement = item.querySelector('img');
        imgElement.addEventListener('click', (e) => {
            e.stopPropagation(); // Evita que el clic se propague
            abrirPantallaCompleta(trabajo.img);
        });
        
        gallery.appendChild(item);
    });
}

// Función para abrir imagen en pantalla completa (modal)
function abrirPantallaCompleta(imgSrc) {
    const modal = document.getElementById('fullscreen-modal');
    const fullscreenImg = document.getElementById('fullscreen-img');
    
    fullscreenImg.src = imgSrc;
    modal.style.display = 'flex';
}

// Función para cerrar el modal (pantalla completa)
function cerrarPantallaCompleta() {
    const modal = document.getElementById('fullscreen-modal');
    modal.style.display = 'none';
    document.getElementById('fullscreen-img').src = '';
}

// Navegación entre pantallas
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// Contacto: WhatsApp de la Señora Consuelo
function contactarWhatsApp() {
    const telefono = "5648853761";
    // Formatear número (eliminar espacios, guiones, etc.)
    const numeroLimpio = telefono.replace(/\s+/g, '').replace(/-/g, '');
    // Abrir WhatsApp (web o app)
    window.open(`https://wa.me/${numeroLimpio}`, '_blank');
}

// Inicializar eventos y contenido cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Cargar productos dinámicamente
    cargarProductos();
    // Cargar trabajos
    cargarTrabajos();

    // Botones principales
    const btnTrabajos = document.getElementById('btn-trabajos');
    const btnContacto = document.getElementById('btn-contacto');
    const btnBackHome = document.getElementById('btn-back-home');

    if (btnTrabajos) {
        btnTrabajos.addEventListener('click', () => {
            showScreen('trabajos-screen');
            cargarTrabajos(); // Recargar por si acaso
        });
    }

    if (btnContacto) {
        btnContacto.addEventListener('click', contactarWhatsApp);
    }

    if (btnBackHome) {
        btnBackHome.addEventListener('click', () => {
            showScreen('home-screen');
        });
    }

    // Configurar modal: al hacer clic en cualquier parte del modal se cierra
    const modal = document.getElementById('fullscreen-modal');
    if (modal) {
        modal.addEventListener('click', cerrarPantallaCompleta);
    }
});