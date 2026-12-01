/* ============================================================
   PAGINA DE PRODUCTOS
   Armado dinamico
   Agrego el consumo de la API de curiosidades del café, para mostrar un mensaje al usuario.
   ============================================================ */

async function mostrarDatoCafe() {
  try {
    const response = await fetch("https://api.adviceslip.com/advice");
    if (!response.ok) {
      throw new Error(`Error ${response.status}`);
    }
    const data = await response.json();
    Swal.fire({
      icon: "info",
      title: "Frase del día ☕ (en inglés)",
      text: data.slip.advice,
      confirmButtonText: "Cerrar",
      confirmButtonColor: "#c89f65"
    });
  } catch (error) {
    console.error(error);
    Swal.fire({
      icon: "error",
      title: "No pudimos obtener la frase del día",
      text: "Intentá nuevamente más tarde."
    });
  }
}



function crearCard(producto) {
  return `
    <article class="card">
      <img src="${producto.imagen}" alt="${producto.nombre}">
      <div class="card-info">
        <span class="categoria">${producto.categoria}</span>
        <h3>${producto.nombre}</h3>
        <p>${producto.descripcion}</p>
        <span class="precio">${formatearPrecio(producto.precio)}</span>
        <button onclick="agregarProducto(${producto.id})">
          <i class="fa-solid fa-cart-plus"></i>
          Agregar al carrito
        </button>
      </div>
    </article>
  `;
}

function mostrarProductos() {

  const grillaTogo = document.getElementById("grilla-togo");
  const grillaMolido = document.getElementById("grilla-molido");

  grillaTogo.innerHTML = "";
  grillaMolido.innerHTML = "";

  for (let i = 0; i < productos.length; i++) {
    const producto = productos[i];
    if (producto.categoria === "Coffee To Go") {
      grillaTogo.innerHTML += crearCard(producto);
    } else if (producto.categoria === "Café Molido") {
      grillaMolido.innerHTML += crearCard(producto);
    }
  }
}



// Mensaje mientras cargan los productos, para que no quede la grilla vacia
function mostrarCargando() {
  const grillatogo = document.getElementById("grilla-togo");
  grillatogo.innerHTML = `<p class="mensaje-grilla"><i class="fa-solid fa-spinner fa-spin"></i> Cargando productos...</p>`;
  const grillamolido = document.getElementById("grilla-molido");
  grillamolido.innerHTML = `<p class="mensaje-grilla"><i class="fa-solid fa-spinner fa-spin"></i> Cargando productos...</p>`;
}

// Mensaje hay error en carga de productos, para que no quede la grilla vacia
function mostrarError() {
  const grillatogo = document.getElementById("grilla-togo");
  grillatogo.innerHTML = `<p class="mensaje-grilla">No se pudo cargar los productos. Reintente más tarde.</p>`;
  const grillamolido = document.getElementById("grilla-molido");
  grillamolido.innerHTML = `<p class="mensaje-grilla">No se pudo cargar los productos. Reintente más tarde.</p>`;
}


//ejecución de funciones al cargar la página
mostrarCargando();

//no se usa mas la api, pero se deja el manejo de promesas para poder usarlo en el futuro si se desea

cargarProductos()
  .then(function () {
    mostrarProductos();
  })
  .catch(function (error) {
    console.error(error);
    mostrarError();
  });
