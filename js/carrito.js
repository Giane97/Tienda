let carrito = JSON.parse(localStorage.getItem('carrito')) || [];


function agregarAlCarrito(producto) {

    const item = carrito.find(item => item.id === producto.id);
    if (item) {
        item.cantidad += 1;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }
    
    guardarCarrito();
    actualizarCarrito();
    mostrarToast();
    animarIconoCarrito();
}

function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function actualizarCarrito() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');
    
    if (!cartItems || !cartTotal || !cartCount) return;
    
    cartItems.innerHTML = '';
    
    let total = 0;
    let count = 0;
    
    carrito.forEach(item => {
        total += item.price * item.cantidad;
        count += item.cantidad;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item animate__animated animate__fadeInRight';
        cartItem.innerHTML = `
            <img src="${item.image}" class="cart-img" alt="${item.title}">
            <div class="item-info">
                <div class="item-title">${item.title}</div>
                <div class="item-price">$${item.price}</div>
            </div>
            <div class="item-controls">
                <button class="qty-btn" onclick="cambiarCantidad(${item.id}, -1)">−</button>
                <span class="qty-number">${item.cantidad}</span>
                <button class="qty-btn" onclick="cambiarCantidad(${item.id}, 1)">+</button>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    // Actualizar total y contador
    cartTotal.textContent = total;
    cartCount.textContent = count;
}

function cambiarCantidad(id, cambio) {
    const item = carrito.find(item => item.id === id);
    if (item) {
        item.cantidad += cambio;
        if (item.cantidad <= 0) {
            carrito = carrito.filter(item => item.id !== id);
        }
        guardarCarrito();
        actualizarCarrito();
    }
}

function vaciarCarrito() {
    if (confirm('¿Seguro que querés vaciar el carrito?')) {
        carrito = [];
        guardarCarrito();
        actualizarCarrito();
    }
}

function mostrarToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

function animarIconoCarrito() {
    const icono = document.getElementById('cart-icon');
    icono.classList.add('animate__animated', 'animate__bounce');
    setTimeout(() => {
        icono.classList.remove('animate__animated', 'animate__bounce');
    }, 800);
}

document.addEventListener('DOMContentLoaded', () => {
    
    // Actualizar el carrito al cargar la página
    actualizarCarrito();
    
    const cartIcon = document.getElementById('cart-icon');
    const closeCart = document.getElementById('close-cart');
    const clearCart = document.getElementById('clear-cart');
    
    if (cartIcon) {
        cartIcon.addEventListener('click', () => {
            document.getElementById('cart-sidebar').classList.add('active');
        });
    }
    
    if (closeCart) {
        closeCart.addEventListener('click', () => {
            document.getElementById('cart-sidebar').classList.remove('active');
        });
    }
    
    if (clearCart) {
        clearCart.addEventListener('click', vaciarCarrito);
    }
});