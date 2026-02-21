const data = [
    { id: 1, title: "Airpods", price: 100, image: "../media/airpods.jpeg" },
    { id: 2, title: "Airpodsmax", price: 300, image: "../media/airpodsmax.jpeg" },
    { id: 3, title: "Battery Pack", price: 50, image: "../media/batterypack.jpeg" },
    { id: 4, title: "Cargador Tipo C", price: 20, image: "../media/cargadortipoc.jpeg" },
    { id: 5, title: "Game Slim", price: 400, image: "../media/game.jpeg" },
    { id: 6, title: "Parlante JBL", price: 150, image: "../media/parlante.jpeg" }
];

function cargarProductos() {
    const productos = document.getElementById('productos');
    if (!productos) return;

    productos.innerHTML = '';
    data.forEach(producto => {
        const productoHTML = `
            <div class="card">
                <img src="${producto.image}" class="imagen" />
                <h5>${producto.title}</h5>
                <p>$${producto.price}</p>
                <button class="boton" type="button" onclick="agregarAlCarrito(${JSON.stringify(producto).replace(/"/g, '&quot;')})">
                    <strong>Añadir al carrito</strong>
                </button>
            </div>
        `;
        productos.innerHTML += productoHTML;
    });
}

document.addEventListener('DOMContentLoaded', cargarProductos);