import { CATEGORIAS } from './productos.js';

// =====================================================
// FUNCIONES AUXILIARES
// =====================================================

/**
 * Compara dos identificadores.
 * Permite comparar el número 3 con el texto '3'.
 *
 * @param {number|string} id1 - Primer identificador.
 * @param {number|string} id2 - Segundo identificador.
 * @returns {boolean} True si los identificadores coinciden.
 */
const mismosIds = (id1, id2) => Number(id1) === Number(id2);


/**
 * Comprueba si un identificador es válido.
 *
 * @param {number|string} id - Identificador que se comprueba.
 * @returns {boolean} True si es un entero positivo.
 */
const idValido = (id) =>
  String(id).trim() !== '' &&
  Number.isInteger(Number(id)) &&
  Number(id) > 0;


// =====================================================
// FAMILIA 1. CAMBIAR PRODUCTOS
// =====================================================

/**
 * Añade un producto nuevo al array.
 * No modifica el array original.
 *
 * @param {Object[]} productos - Lista original.
 * @param {Object} nuevoProducto - Producto que se añade.
 * @returns {Object[]} Nuevo array con el producto añadido.
 */
export const agregarProducto = (productos, nuevoProducto) => {
  return [...productos, nuevoProducto];
};


/**
 * Modifica los datos de un producto.
 * Conserva los campos que no se modifican.
 *
 * @param {Object[]} productos - Lista de productos.
 * @param {number|string} id - Identificador del producto.
 * @param {Object} nuevosDatos - Datos que se quieren modificar.
 * @returns {Object[]} Nuevo array actualizado.
 */
export const modificarProducto = (productos, id, nuevosDatos) => {
  return productos.map((producto) =>
    mismosIds(producto.id, id)
      ? { ...producto, ...nuevosDatos }
      : producto
  );
};


/**
 * Elimina un producto de la lista.
 *
 * @param {Object[]} productos - Lista de productos.
 * @param {number|string} id - Identificador del producto.
 * @returns {Object[]} Nuevo array sin el producto.
 */
export const eliminarProducto = (productos, id) => {
  return productos.filter((producto) => !mismosIds(producto.id, id));
};


/**
 * Suma unidades al stock de un producto.
 *
 * @param {Object[]} productos - Lista de productos.
 * @param {number|string} id - Identificador del producto.
 * @param {number} cantidad - Unidades que se reponen.
 * @returns {Object[]} Nuevo array actualizado.
 */
export const reponerStock = (productos, id, cantidad) => {
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    return productos;
  }

  return productos.map((producto) =>
    mismosIds(producto.id, id)
      ? { ...producto, stock: producto.stock + cantidad }
      : producto
  );
};


/**
 * Resta unidades del stock al realizar una venta.
 * Si no hay suficiente stock, no realiza la venta.
 *
 * @param {Object[]} productos - Lista de productos.
 * @param {number|string} id - Identificador del producto.
 * @param {number} cantidad - Unidades vendidas.
 * @returns {Object[]} Nuevo array actualizado o el original si no es posible.
 */
export const venderStock = (productos, id, cantidad) => {
  const producto = productos.find((p) => mismosIds(p.id, id));

  if (
    !producto ||
    !Number.isInteger(cantidad) ||
    cantidad <= 0 ||
    cantidad > producto.stock
  ) {
    return productos;
  }

  return productos.map((p) =>
    mismosIds(p.id, id)
      ? { ...p, stock: p.stock - cantidad }
      : p
  );
};


/**
 * Activa o desactiva la oferta de un producto.
 *
 * @param {Object[]} productos - Lista de productos.
 * @param {number|string} id - Identificador del producto.
 * @param {boolean} enOferta - Estado de la oferta.
 * @returns {Object[]} Nuevo array actualizado.
 */
export const cambiarOferta = (productos, id, enOferta) => {
  return productos.map((producto) =>
    mismosIds(producto.id, id)
      ? { ...producto, enOferta }
      : producto
  );
};


/**
 * Aplica un descuento a todos los productos de una categoría.
 * Los precios se redondean a dos decimales.
 *
 * @param {Object[]} productos - Lista de productos.
 * @param {string} categoria - Categoría a la que se aplica.
 * @param {number} descuento - Porcentaje de descuento (ejemplo: 10).
 * @returns {Object[]} Nuevo array con los precios actualizados.
 */
export const aplicarDescuento = (productos, categoria, descuento) => {
  if (!Number.isFinite(descuento) || descuento < 0 || descuento > 100) {
    return productos;
  }

  return productos.map((producto) =>
    producto.categoria === categoria
      ? {
          ...producto,
          precio: Number(
            (producto.precio * (1 - descuento / 100)).toFixed(2)
          )
        }
      : producto
  );
};


// =====================================================
// FAMILIA 2. BUSCAR Y FILTRAR
// =====================================================

/**
 * Busca un producto por su identificador.
 * Si no existe, devuelve null.
 *
 * @param {Object[]} productos - Lista de productos.
 * @param {number|string} id - Identificador que se busca.
 * @returns {Object|null} Producto encontrado o null.
 */
export const obtenerProductoPorId = (productos, id) => {
  return productos.find((producto) => mismosIds(producto.id, id)) ?? null;
};


/**
 * Busca productos cuyo nombre contenga el texto indicado.
 * La búsqueda no distingue mayúsculas de minúsculas.
 * Si el texto está vacío, devuelve todos los productos.
 *
 * @param {Object[]} productos - Lista de productos.
 * @param {string} texto - Texto que se busca.
 * @returns {Object[]} Productos coincidentes.
 */
export const buscarPorNombre = (productos, texto = '') => {
  const busqueda = texto.trim().toLowerCase();

  if (busqueda === '') {
    return [...productos];
  }

  return productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda)
  );
};


/**
 * Filtra productos por categoría.
 * Si se indica 'Todas', devuelve todos los productos.
 *
 * @param {Object[]} productos - Lista de productos.
 * @param {string} categoria - Categoría o 'Todas'.
 * @returns {Object[]} Productos de la categoría seleccionada.
 */
export const filtrarPorCategoria = (productos, categoria = 'Todas') => {
  if (categoria === 'Todas') {
    return [...productos];
  }

  return productos.filter((producto) => producto.categoria === categoria);
};


/**
 * Devuelve los productos que están en oferta.
 *
 * @param {Object[]} productos - Lista de productos.
 * @returns {Object[]} Productos con enOferta igual a true.
 */
export const productosEnOferta = (productos) => {
  return productos.filter((producto) => producto.enOferta);
};


/**
 * Devuelve los productos que tienen stock igual a cero.
 *
 * @param {Object[]} productos - Lista de productos.
 * @returns {Object[]} Productos agotados.
 */
export const productosAgotados = (productos) => {
  return productos.filter((producto) => producto.stock === 0);
};


// =====================================================
// FAMILIA 3. ORDENAR PRODUCTOS
// =====================================================

/**
 * Ordena los productos por el campo indicado.
 * Por defecto, ordena de forma ascendente.
 * No modifica el array original.
 *
 * @param {Object[]} productos - Lista de productos.
 * @param {string} campo - Campo por el que ordenar: nombre, precio o stock.
 * @param {string} direccion - 'asc' o 'desc'.
 * @returns {Object[]} Nuevo array ordenado.
 */
export const ordenarProductos = (
  productos,
  campo = 'nombre',
  direccion = 'asc'
) => {
  const permitidos = ['nombre', 'precio', 'stock'];

  if (!permitidos.includes(campo)) {
    return [...productos];
  }

  const factor = direccion === 'desc' ? -1 : 1;

  return [...productos].sort((a, b) => {
    if (typeof a[campo] === 'string') {
      return factor * a[campo].localeCompare(b[campo]);
    }

    return factor * (a[campo] - b[campo]);
  });
};


// =====================================================
// FAMILIA 4. RESUMIR Y CALCULAR
// =====================================================

/**
 * Cuenta cuántos productos hay en cada categoría.
 *
 * @param {Object[]} productos - Lista de productos.
 * @returns {Object} Objeto con el número de productos por categoría.
 */
export const contarPorCategoria = (productos) => {
  return productos.reduce((contador, producto) => {
    contador[producto.categoria] =
      (contador[producto.categoria] || 0) + 1;

    return contador;
  }, {});
};


/**
 * Calcula el valor económico total del almacén.
 * Multiplica el precio por las unidades disponibles.
 *
 * @param {Object[]} productos - Lista de productos.
 * @returns {number} Valor total del almacén.
 */
export const calcularValorAlmacen = (productos) => {
  return Number(
    productos.reduce(
      (total, producto) => total + producto.precio * producto.stock,
      0
    ).toFixed(2)
  );
};


/**
 * Calcula todas las unidades disponibles en el almacén.
 *
 * @param {Object[]} productos - Lista de productos.
 * @returns {number} Total de unidades.
 */
export const calcularUnidadesTotales = (productos) => {
  return productos.reduce((total, producto) => total + producto.stock, 0);
};


/**
 * Calcula el precio medio de los productos.
 * Si no hay productos, devuelve cero.
 *
 * @param {Object[]} productos - Lista de productos.
 * @returns {number} Precio medio redondeado a dos decimales.
 */
export const calcularPrecioMedio = (productos) => {
  if (productos.length === 0) {
    return 0;
  }

  const total = productos.reduce(
    (suma, producto) => suma + producto.precio,
    0
  );

  return Number((total / productos.length).toFixed(2));
};


/**
 * Busca el producto con el precio más alto.
 * Si la lista está vacía, devuelve null.
 *
 * @param {Object[]} productos - Lista de productos.
 * @returns {Object|null} Producto más caro o null.
 */
export const obtenerProductoMasCaro = (productos) => {
  if (productos.length === 0) {
    return null;
  }

  return productos.reduce((masCaro, producto) =>
    producto.precio > masCaro.precio ? producto : masCaro
  );
};


/**
 * Genera un resumen general de la tienda.
 *
 * @param {Object[]} productos - Lista de productos.
 * @returns {Object} Resumen con cantidades, valor y precio medio.
 */
export const obtenerResumenTienda = (productos) => {
  return {
    totalProductos: productos.length,
    unidadesTotales: calcularUnidadesTotales(productos),
    valorAlmacen: calcularValorAlmacen(productos),
    precioMedio: calcularPrecioMedio(productos),
    productosAgotados: productosAgotados(productos).length,
    productosEnOferta: productosEnOferta(productos).length,
    productosPorCategoria: contarPorCategoria(productos)
  };
};


// =====================================================
// FAMILIA 5. VALIDAR PRODUCTOS
// =====================================================

/**
 * Comprueba que los datos de un producto sean correctos.
 *
 * Reglas:
 * - El id debe ser un entero positivo y único.
 * - El nombre no puede estar vacío.
 * - La categoría debe estar permitida.
 * - El precio debe ser un número igual o mayor que cero.
 * - El stock debe ser un entero igual o mayor que cero.
 * - enOferta debe ser boolean.
 *
 * @param {Object[]} productos - Productos existentes.
 * @param {Object} producto - Producto que se quiere validar.
 * @returns {string[]} Lista de errores. Vacía si es correcto.
 */
export const validarProducto = (productos, producto) => {
  const reglas = [
    {
      condicion: idValido(producto.id),
      mensaje: 'El id debe ser un entero positivo.'
    },
    {
      condicion: !productos.some((p) => mismosIds(p.id, producto.id)),
      mensaje: 'El id ya existe.'
    },
    {
      condicion:
        typeof producto.nombre === 'string' &&
        producto.nombre.trim() !== '',
      mensaje: 'El nombre es obligatorio.'
    },
    {
      condicion: CATEGORIAS.includes(producto.categoria),
      mensaje: 'La categoría no es válida.'
    },
    {
      condicion:
        typeof producto.precio === 'number' &&
        Number.isFinite(producto.precio) &&
        producto.precio >= 0,
      mensaje: 'El precio debe ser un número igual o mayor que cero.'
    },
    {
      condicion:
        Number.isInteger(producto.stock) &&
        producto.stock >= 0,
      mensaje: 'El stock debe ser un entero igual o mayor que cero.'
    },
    {
      condicion: typeof producto.enOferta === 'boolean',
      mensaje: 'enOferta debe ser true o false.'
    }
  ];

  return reglas
    .filter((regla) => !regla.condicion)
    .map((regla) => regla.mensaje);
};
