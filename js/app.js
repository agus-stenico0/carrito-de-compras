const btnAgregar = document.querySelectorAll(".btn-agregar");
const listaCarrito = document.getElementById("productos-carrito");
const totalElemento = document.getElementById("total");
const mensajeVacio = document.getElementById("mensaje-vacio");
const cantCarrito = document.getElementById('btn-carrito')
const finalizarCompra = document.getElementById('btn-finalizar')

let total = 0;

actualizarEstadoCarrito()

function actualizarEstadoCarrito() {
    const cantidad = listaCarrito.children.length;

    if (listaCarrito.children.length === 0) {
        mensajeVacio.style.display = "block";
    } else {
        mensajeVacio.style.display = "none";
    }

    cantCarrito.textContent = `Carrito(${cantidad})`;

    if (cantidad === 0) {
        finalizarCompra.disabled = true;
        finalizarCompra.classList.add('btn-inactivo');
        
    } else {
        finalizarCompra.disabled = false;
        finalizarCompra.classList.remove('btn-inactivo');
    }
}

btnAgregar.forEach(boton => {
    boton.addEventListener("click", () => {

        const card = boton.closest(".card");

        const nombre = card.querySelector("h3").textContent;
        const precioTexto = card.querySelector(".precio").textContent;

        const precio = parseFloat(precioTexto.replace("$", ""));

        const li = document.createElement("li");

        li.innerHTML = `
            <h3>${nombre}</h3>
            <p>$${precio}</p>
            <button class="btn-eliminar">❌</button>
        `;

        listaCarrito.appendChild(li);
        actualizarEstadoCarrito()

        total += precio;
        totalElemento.textContent = `Total: $${total.toFixed(2)}`;

        li.querySelector(".btn-eliminar").addEventListener("click", () => {
            li.remove();
            total -= precio;
            totalElemento.textContent = `Total: $${total.toFixed(2)}`;
            
            actualizarEstadoCarrito()
        });
    });
});


