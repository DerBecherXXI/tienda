

const carrito = [];
const listaCarrito = document.getElementById('lista-carrito');
const totalCarrito = document.getElementById('total');
const botonesAgregar = document.querySelectorAll('.agregar');
const whatsappLink = document.getElementById('whatsapp-link');

// Agregar producto al carrito (con cantidad)
botonesAgregar.forEach(btn => {
    btn.addEventListener('click', () => {
        const nombre = btn.dataset.nombre;
        const precio = parseInt(btn.dataset.precio);
        const index = carrito.findIndex(item => item.nombre === nombre);
        if (index !== -1) {
            carrito[index].cantidad += 1;
        } else {
            carrito.push({ nombre, precio, cantidad: 1 });
        }
        actualizarCarrito('add', nombre);
    });
});

function actualizarCarrito(animacion = '', productoAnimado = '') {
    listaCarrito.innerHTML = '';
    let total = 0;

    carrito.forEach(item => {
        const li = document.createElement('li');
        li.className = 'carrito-item';
        if (animacion === 'add' && item.nombre === productoAnimado) {
            li.classList.add('fade-in');
        }

        // Nombre y precio
        const info = document.createElement('span');
        info.textContent = `${item.nombre} - $${item.precio * item.cantidad}`;

        // Controles de cantidad
        const controles = document.createElement('div');
        controles.className = 'cantidad-controles';

        const btnMenos = document.createElement('button');
        btnMenos.textContent = '−';
        btnMenos.className = 'cantidad-btn';
        btnMenos.onclick = () => cambiarCantidad(item.nombre, -1);

        const cantidad = document.createElement('span');
        cantidad.textContent = item.cantidad;
        cantidad.style.minWidth = '1.5em';
        cantidad.style.textAlign = 'center';

        const btnMas = document.createElement('button');
        btnMas.textContent = '+';
        btnMas.className = 'cantidad-btn';
        btnMas.onclick = () => cambiarCantidad(item.nombre, 1);

        controles.appendChild(btnMenos);
        controles.appendChild(cantidad);
        controles.appendChild(btnMas);

        // Botón eliminar
        const btnEliminar = document.createElement('button');
        btnEliminar.innerHTML = '🗑️';
        btnEliminar.className = 'eliminar-btn';
        btnEliminar.title = 'Eliminar producto';
        btnEliminar.onclick = () => eliminarProducto(item.nombre, li);

        // Estructura final
        li.appendChild(info);
        li.appendChild(controles);
        li.appendChild(btnEliminar);

        listaCarrito.appendChild(li);

        total += item.precio * item.cantidad;
    });

    totalCarrito.textContent = total;

    // Generar link de WhatsApp
    const mensaje = carrito.map(i => `${i.nombre} x${i.cantidad} - $${i.precio * i.cantidad}`).join('%0A');
    const telefono = '+5491126449695'; // tu número de WhatsApp con código país
    whatsappLink.href = carrito.length
        ? `https://wa.me/${telefono}?text=Hola! Quiero comprar:%0A${mensaje}%0ATotal: $${total}`
        : '#';
}

// Cambiar cantidad de un producto
function cambiarCantidad(nombre, delta) {
    const index = carrito.findIndex(item => item.nombre === nombre);
    if (index !== -1) {
        carrito[index].cantidad += delta;
        if (carrito[index].cantidad <= 0) {
            // Animación de salida antes de eliminar
            const li = [...listaCarrito.children][index];
            li.classList.add('fade-out');
            setTimeout(() => {
                carrito.splice(index, 1);
                actualizarCarrito();
            }, 300);
        } else {
            actualizarCarrito();
        }
    }
}

// Eliminar producto con animación
function eliminarProducto(nombre, li) {
    const index = carrito.findIndex(item => item.nombre === nombre);
    if (index !== -1) {
        li.classList.add('fade-out');
        setTimeout(() => {
            carrito.splice(index, 1);
            actualizarCarrito();
        }, 300);
    }
}

// Inicializar carrito vacío
actualizarCarrito();
