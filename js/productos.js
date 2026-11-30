let productos = [];


function cargarProductos() {
  return fetch("./data/productos.json")
    .then(respuesta => respuesta.json())
    .then(datos => {
      productos = datos;
    });
}