// --- CONFIGURACIÓN GLOBAL ---
const coloresOriginales = [
    '#f260c4', '#ffffff', '#f260c4', 
    '#ffffff', '#f260c4', '#ffffff', 
    '#f260c4', '#ffffff', '#ffffff' // Corregido el último según tu HTML (#ffff)
];

// --- LÓGICA DEL FORMULARIO (index.html) ---
const form = document.getElementById('registroForm');
if (form) {
    const fechaInput = document.getElementById('fecha');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const fechaNacimiento = new Date(fechaInput.value);
        const hoy = new Date();
        let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
        const mes = hoy.getMonth() - fechaNacimiento.getMonth();
        
        if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
             edad--;
        }

        if (edad >= 18) {
            window.location.href = 'tablero.html'; 
        } else {
            alert("Lo sentimos, debes ser mayor de 18 años para acceder.");
        }
    });
}

// --- LÓGICA DEL TABLERO DINÁMICO (tablero.html) ---
const gameContainer = document.getElementById('game-container');
const estadoTablero = document.getElementById('estadoTablero');
let squares = []; // Guardará las referencias de los botones una vez creados

if (gameContainer) {
    // 1. Creamos el contenedor de la cuadrícula (.grid)
    const grid = document.createElement('div');
    grid.className = 'grid';

    // 2. Generamos los 9 botones de forma dinámica mediante un bucle
    coloresOriginales.forEach((color, index) => {
        const numero = index + 1;
        const button = document.createElement('button');
        
        // Configuramos atributos nativos y estilos iniciales
        button.type = 'button';
        button.className = 'square';
        button.style.backgroundColor = 'white'; // Inicializado en blanco según tu lógica
        button.style.color = 'black';
        button.textContent = numero;

        // Configuramos atributos de accesibilidad (A11Y)
        button.setAttribute('aria-pressed', 'false');
        button.setAttribute('aria-describedby', 'instrucciones');
        button.setAttribute('aria-label', `Cuadro ${numero}`);

        // Evento click para cada botón interactivo
        button.addEventListener('click', function() {
            // Evitamos que sume o interactúe si ya estaba negro
            if (this.style.backgroundColor === 'black' || this.style.backgroundColor === 'rgb(0, 0, 0)') {
                return;
            }

            this.style.backgroundColor = 'black';
            this.style.color = 'white'; 
            
            // Actualizamos el estado de accesibilidad a presionado
            this.setAttribute('aria-pressed', 'true');
            
            actualizarContador();
            checkGameOver();
        });

        // Lo añadimos a la cuadrícula y lo guardamos en nuestro array de control
        grid.appendChild(button);
    });

    // 3. Inyectamos la cuadrícula completa con sus botones dentro del contenedor del juego
    gameContainer.appendChild(grid);
    
    // Guardamos la lista actualizada de cuadros para que los temporizadores funcionen
    squares = document.querySelectorAll('.square');

    // --- TEMPORIZADOR INTERMITENTE UNIFICADO ---
    let mostrarImpares = true; 

    setInterval(() => {
        squares.forEach((square, index) => {
            if (square.style.backgroundColor === 'black' || square.style.backgroundColor === 'rgb(0, 0, 0)') {
                return; 
            }

            const numero = index + 1;

            if (mostrarImpares) {
                if (numero % 2 !== 0) {
                    square.style.backgroundColor = 'pink';
                } else {
                    square.style.backgroundColor = 'white';
                }
            } else {
                if (numero % 2 === 0) {
                    square.style.backgroundColor = 'blue';
                } else {
                    square.style.backgroundColor = 'white';
                }
            }
        });

        mostrarImpares = !mostrarImpares;
    }, 3000); 
}

// Cuenta los cuadros negros actuales y actualiza el aria-live
function actualizarContador() {
    const negros = Array.from(squares).filter(s => 
        s.style.backgroundColor === 'black' || s.style.backgroundColor === 'rgb(0, 0, 0)'
    ).length;
    
    if (estadoTablero) {
        estadoTablero.textContent = `El tablero tiene ${negros} cuadros negros de 9.`;
    }
}

function checkGameOver() {
    const allBlack = Array.from(squares).every(s => 
        s.style.backgroundColor === 'black' || s.style.backgroundColor === 'rgb(0, 0, 0)'
    );

    if (allBlack) {
        setTimeout(() => {
            alert("Fin de Juego");
            window.location.href = 'index.html'; 
        }, 100);
    }
}