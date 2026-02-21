document.addEventListener('DOMContentLoaded', function() {
    console.log('Sitio cargado');
    
    
});

const contenedor = document.querySelector('.contenedor-imagenes');
const imagenes = document.querySelectorAll('.contenedor-imagenes img');
const flechaIzq = document.querySelector('.izquierda');
const flechaDer = document.querySelector('.derecha');

let indice = 0;            
const totalImagenes = imagenes.length;

function actualizarCarrusel() {
  const desplazamiento = -indice * 100; 
  contenedor.style.transform = `translateX(${desplazamiento}%)`;
}

flechaDer.addEventListener('click', () => {
  indice = (indice + 1) % totalImagenes; // Vuelve a la img de inicio si es la última
  actualizarCarrusel();
});

flechaIzq.addEventListener('click', () => {
  indice = (indice - 1 + totalImagenes) % totalImagenes; // Vuelve a la última img si es la primera
  actualizarCarrusel();
});