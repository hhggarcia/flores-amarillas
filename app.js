// Configuración de fondos
const backgrounds = [
    { element: document.querySelector('.morning'), name: 'morning' },
    { element: document.querySelector('.afternoon'), name: 'afternoon' },
    { element: document.querySelector('.evening'), name: 'evening' },
    { element: document.querySelector('.night'), name: 'night' }
];

// Frases célebres
const quotes = document.querySelectorAll('.quote');

// Configuración inicial
let currentBackground = 0;
let currentQuote = 0;
let autoChange = true;
let autoChangeInterval;

// Inicializar fondos
function initializeBackgrounds() {
    backgrounds.forEach((bg, index) => {
        bg.element.style.opacity = index === 0 ? '1' : '0';
    });
}

// Ajustar tamaño de fuente de las citas
function adjustQuoteFontSize() {
    quotes.forEach(quote => {
        const textElement = quote.querySelector('.quote-text');
        const container = document.querySelector('.quote-container');
        
        // Reset font size to default
        textElement.style.fontSize = '';
        
        // Check if text overflows
        if (textElement.scrollHeight > container.clientHeight - 40 || 
            textElement.scrollWidth > container.clientWidth - 40) {
            
            // Reduce font size until it fits
            let fontSize = parseInt(window.getComputedStyle(textElement).fontSize);
            while ((textElement.scrollHeight > container.clientHeight - 40 || 
                   textElement.scrollWidth > container.clientWidth - 40) && 
                   fontSize > 14) {
                fontSize--;
                textElement.style.fontSize = `${fontSize}px`;
            }
        }
    });
}

// Cambiar fondo
function changeBackground(direction = 'next') {
    // Ocultar fondo actual
    backgrounds[currentBackground].element.style.opacity = '0';
    
    // Calcular nuevo índice
    if (direction === 'next') {
        currentBackground = (currentBackground + 1) % backgrounds.length;
    } else {
        currentBackground = (currentBackground - 1 + backgrounds.length) % backgrounds.length;
    }
    
    // Mostrar nuevo fondo
    setTimeout(() => {
        backgrounds[currentBackground].element.style.opacity = '1';
    }, 100);
}

// Cambiar frase
function changeQuote(direction = 'next') {
    // Ocultar frase actual
    quotes[currentQuote].classList.remove('active');
    
    // Calcular nuevo índice
    if (direction === 'next') {
        currentQuote = (currentQuote + 1) % quotes.length;
    } else {
        currentQuote = (currentQuote - 1 + quotes.length) % quotes.length;
    }
    
    // Mostrar nueva frase
    setTimeout(() => {
        quotes[currentQuote].classList.add('active');
        adjustQuoteFontSize(); // Ajustar tamaño de fuente para la nueva cita
    }, 500);
}

// Iniciar cambio automático
function startAutoChange() {
    if (autoChangeInterval) clearInterval(autoChangeInterval);
    
    autoChangeInterval = setInterval(() => {
        changeBackground('next');
        changeQuote('next');
    }, 8000); // Cambia cada 8 segundos
}

// Detener cambio automático
function stopAutoChange() {
    clearInterval(autoChangeInterval);
}

// Crear girasoles con JavaScript
function createSunflowers() {
    const container = document.getElementById('sunflower-field');
    const sunflowerCount = Math.max(10, Math.floor(window.innerWidth / 50));
    
    for (let i = 0; i < sunflowerCount; i++) {
        const sunflower = document.createElement('div');
        sunflower.classList.add('sunflower');
        
        // Posición aleatoria
        const left = Math.random() * 100;
        const bottom = Math.random() * 30;
        const size = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        const duration = Math.random() * 3 + 5;
        
        // Estilos
        sunflower.style.position = 'absolute';
        sunflower.style.left = `${left}%`;
        sunflower.style.bottom = `${bottom}%`;
        sunflower.style.width = `${size}px`;
        sunflower.style.height = `${size}px`;
        sunflower.style.background = 'radial-gradient(circle, #FFEB3B 40%, #FFD600 60%)';
        sunflower.style.borderRadius = '50%';
        sunflower.style.boxShadow = `
            0 0 10px #FFEB3B,
            0 0 20px rgba(255, 235, 59, 0.5),
            inset 0 0 10px rgba(139, 69, 19, 0.3)
        `;
        sunflower.style.animation = `
            float ${duration}s ease-in-out infinite ${delay}s,
            glow ${duration/2}s ease-in-out infinite alternate ${delay}s
        `;
        
        // Añadir centro oscuro
        const center = document.createElement('div');
        center.style.position = 'absolute';
        center.style.top = '50%';
        center.style.left = '50%';
        center.style.transform = 'translate(-50%, -50%)';
        center.style.width = '30%';
        center.style.height = '30%';
        center.style.background = 'radial-gradient(circle, #5D4037 30%, #3E2723 70%)';
        center.style.borderRadius = '50%';
        
        sunflower.appendChild(center);
        container.appendChild(sunflower);
    }
}

// Event Listeners
document.getElementById('next-btn').addEventListener('click', () => {
    changeBackground('next');
    changeQuote('next');
});

document.getElementById('prev-btn').addEventListener('click', () => {
    changeBackground('prev');
    changeQuote('prev');
});

document.getElementById('play-btn').addEventListener('click', function() {
    autoChange = !autoChange;
    
    if (autoChange) {
        this.innerHTML = '<i class="fas fa-pause"></i>';
        startAutoChange();
    } else {
        this.innerHTML = '<i class="fas fa-play"></i>';
        stopAutoChange();
    }
});

// Inicializar
window.addEventListener('load', () => {
    initializeBackgrounds();
    createSunflowers();
    adjustQuoteFontSize(); // Ajustar tamaño de fuente inicial
    startAutoChange();
});

// Reajustar cuando cambia el tamaño de la ventana
window.addEventListener('resize', () => {
    document.getElementById('sunflower-field').innerHTML = '';
    createSunflowers();
    adjustQuoteFontSize();
});