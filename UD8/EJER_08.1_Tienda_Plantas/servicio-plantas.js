
// servicio-plantas.js

/**
 * Añade una planta nueva a la lista.
 * @param {Object[]} productos
 * @param {Object} nuevaPlanta
 * @returns {Object[]} Nueva lista de plantas.
 */
export const agregarProducto = (productos, nuevaPlanta) => {
 let mayorId = 0;
  for (const c of lista) {
    if (c.id > mayor) {
      mayor = c.id;
    }
  }
  return mayor + 1;

  return [...productos, nuevaPlanta];

 
};


/**
 * Modifica los datos de una planta existente.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {Object} datosActualizados
 * @returns {Object[]} Nueva lista de plantas.
 */
export const actualizarProducto = (productos, id, datosActualizados) => {

  return productos.map(planta =>
    planta.id === id
      ? { ...planta, ...datosActualizados }
      : planta
  );

};


/**
 * Retira una planta de la lista.
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object[]} Nueva lista de plantas.
 */
export const eliminarProducto = (productos, id) => {

  return productos.filter(planta => planta.id !== id);

};


/**
 * Añade unidades al stock de una planta.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {number} unidades
 * @returns {Object[]} Nueva lista de plantas.
 */
export const reponerStock = (productos, id, unidades) => {

  return productos.map(planta => planta.id === id
    ? { ...planta, stock: planta.stock + unidades }
    : planta
  );

};


/**
 * Resta unidades del stock cuando se vende una planta.
 * Si no hay suficientes unidades, no se realiza la venta
 * y se devuelve la lista original sin modificar.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {number} unidades
 * @returns {Object[]} Nueva lista de plantas.
 */
export const venderProducto = (productos, id, unidades) => {

  const planta = productos.find(p => p.id === id);

  if (!planta || planta.stock < unidades) {
    return productos;
  }

  return productos.map(planta => planta.id === id
    ? { ...planta, stock: planta.stock - unidades }
    : planta
  );

};


/**
 * Activa o desactiva la oferta de una planta.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {boolean} enOferta
 * @returns {Object[]} Nueva lista de plantas.
 */
export const cambiarOferta = (productos, id, enOferta) => {

  return productos.map(planta => planta.id === id
    ? { ...planta, enOferta }
    : planta
  );

};


/**
 * Aplica un descuento a las plantas de una categoría.
 * Los precios resultantes se redondean a dos decimales.
 * @param {Object[]} productos
 * @param {string} categoria
 * @param {number} descuento Porcentaje de descuento.
 * @returns {Object[]} Nueva lista de plantas.
 */
export const aplicarDescuento = (productos, categoria, descuento) => {

  return productos.map(planta => planta.categoria === categoria
    ? {
        ...planta,
        precio: Number(
          (planta.precio * (1 - descuento / 100)).toFixed(2)
        )
      }
    : planta
  );

};


/**
 * Busca una planta por su nombre.
 * Si el texto está vacío, devuelve todas las plantas.
 * Si no encuentra coincidencias, devuelve una lista vacía.
 * @param {Object[]} productos
 * @param {string} nombre
 * @returns {Object[]} Plantas encontradas.
 */
export const buscarPorNombre = (productos, nombre) => {

  const texto = nombre.trim().toLowerCase();

  if (!texto) {
    return [...productos];
  }

  return productos.filter(planta =>
    planta.nombre.toLowerCase().includes(texto)
  );

};


/**
 * Filtra plantas por categoría.
 * Si la categoría es "todas", devuelve todas las plantas.
 * @param {Object[]} productos
 * @param {string} categoria
 * @returns {Object[]} Nueva lista de plantas.
 */
export const filtrarPorCategoria = (productos, categoria = "todas") => {

  if (categoria.toLowerCase() === "todas") {
    return [...productos];
  }

  return productos.filter(planta =>
    planta.categoria.toLowerCase() === categoria.toLowerCase()
  );

};


/**
 * Filtra las plantas que están en oferta.
 * @param {Object[]} productos
 * @returns {Object[]} Plantas en oferta.
 */
export const filtrarPorOferta = (productos) => {

  return productos.filter(planta => planta.enOferta === true);

};


/**
 * Filtra las plantas que tienen el stock agotado.
 * @param {Object[]} productos
 * @returns {Object[]} Plantas agotadas.
 */
export const filtrarAgotados = (productos) => {

  return productos.filter(planta => planta.stock === 0);

};


/**
 * Ordena las plantas por el campo indicado.
 * Admite los campos nombre, precio y stock.
 * @param {Object[]} productos
 * @param {string} campo
 * @param {string} direccion Dirección: "asc" o "desc".
 * @returns {Object[]} Nueva lista ordenada.
 */
export const ordenarProductos = (productos, campo, direccion = "asc") => {

  const copia = [...productos];

  if (direccion.toLowerCase() === "asc") {

    switch (campo.toLowerCase()) {

      case "nombre":

        return copia.sort((a, b) =>
          a.nombre.localeCompare(b.nombre)
        );

      case "precio":

        return copia.sort((a, b) =>
          a.precio - b.precio
        );

      case "stock":

        return copia.sort((a, b) =>
          a.stock - b.stock
        );

      default:

        return copia;

    }

  } else if (direccion.toLowerCase() === "desc") {

    switch (campo.toLowerCase()) {

      case "nombre":

        return copia.sort((a, b) =>
          b.nombre.localeCompare(a.nombre)
        );

      case "precio":

        return copia.sort((a, b) =>
          b.precio - a.precio
        );

      case "stock":

        return copia.sort((a, b) =>
          b.stock - a.stock
        );

      default:

        return copia;

    }

  } else {

    return copia;

  }

};


/**
 * Cuenta cuántas plantas hay en una categoría.
 * @param {Object[]} productos
 * @param {string} categoria
 * @returns {number} Cantidad de plantas.
 */
export const contarPorCategoria = (productos, categoria) => {

  return productos.filter(planta =>
    planta.categoria.toLowerCase() === categoria.toLowerCase()
  ).length;

};


/**
 * Calcula el valor económico total del vivero.
 * Multiplica el precio por las unidades disponibles de cada planta.
 * @param {Object[]} productos
 * @returns {number} Valor total del inventario.
 */
export const calcularValorAlmacen = (productos) => {

  return productos.reduce(
    (total, planta) => total + planta.precio * planta.stock,
    0
  );

};


/**
 * Busca la planta con el precio más alto.
 * Si no hay plantas, devuelve null.
 * @param {Object[]} productos
 * @returns {Object|null} Planta más cara o null.
 */
export const buscarProductoMasCaro = (productos) => {

  if (productos.length === 0) {
    return null;
  }

  return productos.reduce(
    (masCara, planta) =>
      planta.precio > masCara.precio ? planta : masCara
  );

};


/**
 * Genera un resumen general del vivero.
 * Incluye cantidades, ofertas, plantas agotadas
 * y valor económico del inventario.
 * @param {Object[]} productos
 * @returns {Object} Resumen del vivero.
 */
export const generarResumen = (productos) => {

  return {

    totalProductos: productos.length,

    totalEnOferta: filtrarPorOferta(productos).length,

    totalAgotados: filtrarAgotados(productos).length,

    valorAlmacen: calcularValorAlmacen(productos)

  };

};


/**
 * Comprueba que los datos de una planta sean correctos.
 * Devuelve una lista de errores.
 * Si todo es correcto, devuelve [].
 * @param {Object[]} productos
 * @param {Object} nuevaPlanta
 * @returns {string[]} Lista de errores de validación.
 */
export const validarProducto = (productos, nuevaPlanta) => {

  const errores = [];

  if (!nuevaPlanta.nombre || !nuevaPlanta.nombre.trim()) {
    errores.push("El nombre de la planta es obligatorio.");
  }

  if (!nuevaPlanta.categoria || !nuevaPlanta.categoria.trim()) {
    errores.push("La categoría es obligatoria.");
  }

  if (typeof nuevaPlanta.precio !== "number" ||
      !Number.isFinite(nuevaPlanta.precio) ||
      nuevaPlanta.precio <= 0) {
    errores.push("El precio debe ser un número mayor que cero.");
  }

  if (!Number.isInteger(nuevaPlanta.stock) ||
      nuevaPlanta.stock < 0) {
    errores.push("El stock debe ser un número entero igual o mayor que cero.");
  }

  if (nuevaPlanta.id === undefined || nuevaPlanta.id === null) {
    errores.push("El ID es obligatorio.");
  } else if (productos.some(planta => planta.id === nuevaPlanta.id)) {
    errores.push("Ya existe una planta con ese ID.");
  }

  if (typeof nuevaPlanta.enOferta !== "boolean") {
    errores.push("El campo enOferta debe ser true o false.");
  }

  return errores;

};
