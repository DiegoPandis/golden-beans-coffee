/* ============================================================
   PAGINA DE PRODUCTOS
   Pide los productos a la API y arma una card por cada uno.
   ============================================================ */

/* function mostrarProductos() {
  const grilla = document.getElementById("grilla-productos");
  grilla.innerHTML = "";   // empezamos con la grilla vacia

  for (let i = 0; i < productos.length; i++) {
    const producto = productos[i];

    grilla.innerHTML += `
      <article class="card">
        <img src="${producto.imagen}" alt="${producto.nombre}">
        <div class="card-info">
          <span class="categoria">${producto.categoria}</span>
          <h3>${producto.nombre}</h3>
          <p>${producto.descripcion}</p>
          <span class="precio">${formatearPrecio(producto.precio)}</span>
          <button onclick="agregarProducto(${producto.id})">
            <i class="fa-solid fa-cart-plus"></i> Agregar al carrito
          </button>
        </div>
      </article>
    `;
  }
} */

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



// Mensaje mientras esperamos la respuesta de la API
function mostrarCargando() {
  const grillatogo = document.getElementById("grilla-togo");
  grillatogo.innerHTML = `<p class="mensaje-grilla"><i class="fa-solid fa-spinner fa-spin"></i> Cargando productos...</p>`;
  const grillamolido = document.getElementById("grilla-molido");
  grillamolido.innerHTML = `<p class="mensaje-grilla"><i class="fa-solid fa-spinner fa-spin"></i> Cargando productos...</p>`;
}

// Mensaje si la API no responde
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
