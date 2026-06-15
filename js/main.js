// Función de inicialización segura para Lucide
function initIcons() {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    } else {
        // Reintentar brevemente si la librería aún no está lista
        setTimeout(initIcons, 100);
    }
}

// Ejecutar al cargar el DOM
document.addEventListener('DOMContentLoaded', initIcons);

// Datos del Portafolio
const portfolioData = {
    gastronomia: {
        title: 'Gastronomía Sensorial',
        category: 'Food Photography',
        desc: 'Capturando la textura, el vapor y el color que despiertan el hambre. Mi trabajo gastronómico se centra en la honestidad de los ingredientes y la atmósfera de la cocina.',
        img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=200',
            'https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=200',
            'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=200'
        ]
    },
    retratos: {
        title: 'Retratos Humanos',
        category: 'Portrait',
        desc: 'Cada rostro es un mapa de experiencias. Busco la vulnerabilidad y la fuerza en el silencio de una sesión controlada o en la espontaneidad de un encuentro casual.',
        img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200',
            'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200'
        ]
    },
    urbano: {
        title: 'Pulso Urbano',
        category: 'Architecture / Street',
        desc: 'La ciudad nunca duerme, pero tiene momentos de quietud absoluta. Exploro la geometría de las sombras y el caos organizado de las grandes metrópolis.',
        img: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1470075801209-17f9ec0cada6?w=200',
            'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=200',
            'https://images.unsplash.com/photo-1444723121867-7a241cacace9?w=200'
        ]
    },
    bodas: {
        title: 'Bodas con Alma',
        category: 'Events',
        desc: 'Lejos de los posados rígidos, me enfoco en las lágrimas compartidas, las risas nerviosas y los pequeños detalles que hacen que ese día sea eterno.',
        img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1519741497674-611481863552?w=200',
            'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=200',
            'https://images.unsplash.com/photo-1522673607200-164883eecd0c?w=200'
        ]
    },
    lifestyle: {
        title: 'Estilo de Vida',
        category: 'Commercial',
        desc: 'Contenido visual orgánico para marcas que quieren conectar con su audiencia de forma natural. Sin artificios, solo momentos reales con productos reales.',
        img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000',
        gallery: [
            'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=200',
            'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?w=200',
            'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=200'
        ]
    }
};

// Lógica de Modales
const overlay = document.getElementById('modal-overlay');
const content = document.getElementById('modal-content');

function openModal(key) {
    const data = portfolioData[key];
    if (!data) return;

    document.getElementById('modal-img').src = data.img;
    document.getElementById('modal-title').innerText = data.title;
    document.getElementById('modal-category').innerText = data.category;
    document.getElementById('modal-desc').innerText = data.desc;

    const galleryHtml = data.gallery.map(url => `
        <div class="aspect-square rounded-lg overflow-hidden grayscale hover:grayscale-0 transition">
            <img src="${url}" class="w-full h-full object-cover">
        </div>
    `).join('');
    document.getElementById('modal-gallery').innerHTML = galleryHtml;

    overlay.classList.remove('hidden');
    setTimeout(() => {
        overlay.style.opacity = '1';
        content.classList.remove('scale-95');
        content.classList.add('scale-100');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    overlay.style.opacity = '0';
    content.classList.remove('scale-100');
    content.classList.add('scale-95');
    setTimeout(() => {
        overlay.classList.add('hidden');
        document.body.style.overflow = '';
    }, 300);
}

// Cerrar al hacer clic fuera o Escape
overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// Animación Scroll Reveal
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Mobile Menu Placeholder
document.getElementById('menu-btn').addEventListener('click', () => {
    // Aquí podrías añadir una lógica de menú móvil si fuera necesario, 
    // pero para este diseño minimalista los enlaces del hero suelen bastar.
});