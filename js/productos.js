/*Definicion de variable productos*/
let productos = [];

/*Carga de productos desde el archivo JSON*/
async function cargarProductos() {
  const respuesta = await fetch("./data/productos.json");
  const datos = await respuesta.json();
  productos = datos;
}