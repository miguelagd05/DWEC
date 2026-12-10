// =====================================================================
// SERVICIO DE PRODUCTOS - EJERCICIO DE NOTION (versión completa)
// =====================================================================
// Reglas del ejercicio:
//  1) El array "productos" va SIEMPRE como primer parámetro.
//  2) PROHIBIDO modificar lo recibido: nada de push, pop, shift,
//     unshift, splice, ni sort/reverse sobre el array recibido,
//     ni asignar propiedades (producto.stock = 0).
//  3) PROHIBIDO console.log, alert o tocar el DOM dentro del servicio.
//  4) Cada tipo de función devuelve siempre lo mismo:
//       - cambia / filtra / ordena  → array nuevo ([] si no hay)
//       - busca uno                 → el producto o null
//       - resume                    → un número o un objeto
//       - valida                    → array de errores ([] si todo OK)
//
// Necesita un package.json con:  { "type": "module" }
// =====================================================================

import { CATEGORIAS } from './productos.js';


// =====================================================================
// FUNCIONES AUXILIARES (sin export: solo se usan dentro de este archivo)
// =====================================================================

// Compara dos ids sin importar si uno es texto ('3') y otro número (3).
function mismoId(a, b) {
  const numeroA = Number(a);
  const numeroB = Number(b);
  return numeroA === numeroB;
}

// Redondea un número a 2 decimales.
// Ej: 4435.730000001 → 443573.0000001 → 443573 → 4435.73
function redondear(numero) {
  return Math.round(numero * 100) / 100;
}


// =====================================================================
// FAMILIA 1: CAMBIAR (devuelven un array nuevo)
// =====================================================================

/**
 * Añade un producto nuevo con un id que no exista.
 * @param {Object[]} productos
 * @param {Object} datos - nombre, categoria, precio, stock, enOferta
 * @returns {Object[]} Array nuevo con el producto añadido al final
 */
export function agregarProducto(productos, datos) {
  // Busco el id más grande que existe (empiezo en 0 por si está vacío).
  let mayorId = 0;
  for (let i = 0; i < productos.length; i++) {
    if (productos[i].id > mayorId) {
      mayorId = productos[i].id;
    }
  }

  // El id nuevo es el mayor + 1, así nunca se repite.
  const nuevoId = mayorId + 1;

  // Copia de los datos recibidos + el id.
  const productoNuevo = Object.assign({}, datos, { id: nuevoId });

  // concat devuelve un array nuevo (push modificaría el original).
  return productos.concat(productoNuevo);
}

/**
 * Cambia uno o varios campos de un producto.
 * Si el id no existe, el array queda igual.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {Object} cambios - solo los campos a cambiar, ej: { precio: 50 }
 * @returns {Object[]} Array nuevo
 */
export function actualizarProducto(productos, id, cambios) {
  const resultado = productos.map(function (p) {
    if (mismoId(p.id, id)) {
      // Copia de p con los cambios encima (los cambios sobrescriben).
      // Pongo el id al final para que nadie pueda cambiarlo por error.
      return Object.assign({}, p, cambios, { id: p.id });
    } else {
      return p;
    }
  });
  return resultado;
}

/**
 * Quita un producto de la lista.
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object[]} Array nuevo sin ese producto
 */
export function eliminarProducto(productos, id) {
  const resultado = productos.filter(function (p) {
    // Me quedo con los que tienen un id DISTINTO al que quiero quitar.
    return !mismoId(p.id, id);
  });
  return resultado;
}

/**
 * Suma unidades al stock (llega mercancía).
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {number} cantidad - unidades que llegan
 * @returns {Object[]} Array nuevo
 */
export function reponerStock(productos, id, cantidad) {
  const resultado = productos.map(function (p) {
    if (mismoId(p.id, id)) {
      const nuevoStock = p.stock + cantidad;
      return Object.assign({}, p, { stock: nuevoStock });
    } else {
      return p;
    }
  });
  return resultado;
}

/**
 * Resta unidades al stock (se vende).
 * Si se piden más unidades de las que hay, NO se vende:
 * el producto queda igual y el stock nunca es negativo.
 * @param {Object[]} productos
 * @param {number|string} id
 * @param {number} cantidad - unidades que se venden
 * @returns {Object[]} Array nuevo
 */
export function venderProducto(productos, id, cantidad) {
  const resultado = productos.map(function (p) {
    const esElProducto = mismoId(p.id, id);
    const hayStockSuficiente = p.stock >= cantidad;

    // Tienen que cumplirse las dos cosas a la vez (&&).
    if (esElProducto && hayStockSuficiente) {
      const nuevoStock = p.stock - cantidad;
      return Object.assign({}, p, { stock: nuevoStock });
    } else {
      return p;
    }
  });
  return resultado;
}

/**
 * Pone un producto en oferta, o lo quita si ya estaba.
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object[]} Array nuevo
 */
export function cambiarOferta(productos, id) {
  const resultado = productos.map(function (p) {
    if (mismoId(p.id, id)) {
      // ! invierte: true pasa a false y false pasa a true.
      const ofertaNueva = !p.enOferta;
      return Object.assign({}, p, { enOferta: ofertaNueva });
    } else {
      return p;
    }
  });
  return resultado;
}

/**
 * Rebaja el precio de todos los productos de una categoría.
 * Los precios se devuelven con 2 decimales.
 * @param {Object[]} productos
 * @param {string} categoria
 * @param {number} porcentaje - ej: 10 para un 10 %
 * @returns {Object[]} Array nuevo
 */
export function aplicarDescuento(productos, categoria, porcentaje) {
  const resultado = productos.map(function (p) {
    if (p.categoria === categoria) {
      // Con 10 %: multiplicador = 1 - 10/100 = 0.9
      const multiplicador = 1 - porcentaje / 100;
      const precioNuevo = redondear(p.precio * multiplicador);
      return Object.assign({}, p, { precio: precioNuevo });
    } else {
      return p;
    }
  });
  return resultado;
}


// =====================================================================
// FAMILIA 2: BUSCAR Y FILTRAR
// =====================================================================

/**
 * Busca UN producto concreto.
 * @param {Object[]} productos
 * @param {number|string} id
 * @returns {Object|null} El producto, o null si no existe
 */
export function obtenerProductoPorId(productos, id) {
  // find devuelve el primero que cumpla, o undefined si no hay ninguno.
  const encontrado = productos.find(function (p) {
    return mismoId(p.id, id);
  });

  // Nuestra regla: devolver null (no undefined).
  if (encontrado === undefined) {
    return null;
  } else {
    return encontrado;
  }
}

/**
 * Busca productos cuyo nombre contenga el texto (sin importar mayúsculas).
 * Con texto vacío devuelve todos los productos.
 * @param {Object[]} productos
 * @param {string} [texto='']
 * @returns {Object[]} Array nuevo ([] si no hay coincidencias)
 */
export function buscarProductos(productos, texto = '') {
  const textoLimpio = texto.trim().toLowerCase();

  const resultado = productos.filter(function (p) {
    const nombreMinusculas = p.nombre.toLowerCase();
    // includes('') es true siempre → texto vacío devuelve todos.
    return nombreMinusculas.includes(textoLimpio);
  });
  return resultado;
}

/**
 * Devuelve solo los productos de una categoría.
 * 'Todas' significa "sin filtrar".
 * @param {Object[]} productos
 * @param {string} [categoria='Todas']
 * @returns {Object[]} Array nuevo
 */
export function filtrarPorCategoria(productos, categoria = 'Todas') {
  if (categoria === 'Todas') {
    // slice() sin parámetros hace una copia del array.
    return productos.slice();
  } else {
    const resultado = productos.filter(function (p) {
      return p.categoria === categoria;
    });
    return resultado;
  }
}

/**
 * Devuelve solo los productos en oferta.
 * @param {Object[]} productos
 * @returns {Object[]} Array nuevo
 */
export function productosEnOferta(productos) {
  const resultado = productos.filter(function (p) {
    // enOferta ya es true o false, sirve directamente como condición.
    return p.enOferta === true;
  });
  return resultado;
}

/**
 * Devuelve solo los productos agotados (stock 0).
 * @param {Object[]} productos
 * @returns {Object[]} Array nuevo
 */
export function productosAgotados(productos) {
  const resultado = productos.filter(function (p) {
    return p.stock === 0;
  });
  return resultado;
}


// =====================================================================
// FAMILIA 3: ORDENAR
// =====================================================================

/**
 * Ordena la lista por un campo.
 * @param {Object[]} productos
 * @param {string} [campo='nombre'] - 'nombre' | 'precio' | 'stock'
 * @param {string} [sentido='asc'] - 'asc' (menor a mayor) | 'desc'
 * @returns {Object[]} Copia ordenada (el original NO se toca)
 */
export function ordenarProductos(productos, campo = 'nombre', sentido = 'asc') {
  // IMPORTANTE: sort modifica el array sobre el que se llama.
  // Por eso primero hago una copia con slice() y ordeno la copia.
  const copia = productos.slice();

  // Si el sentido es descendente, doy la vuelta al resultado (-1).
  let factor = 1;
  if (sentido === 'desc') {
    factor = -1;
  }

  copia.sort(function (a, b) {
    // Si el campo es texto, se compara con localeCompare
    // (respeta tildes y orden alfabético).
    if (typeof a[campo] === 'string') {
      return a[campo].localeCompare(b[campo]) * factor;
    } else {
      // Si es número, basta con restar:
      // negativo = a va antes, positivo = b va antes.
      return (a[campo] - b[campo]) * factor;
    }
  });

  return copia;
}


// =====================================================================
// FAMILIA 4: RESUMIR (devuelven un número o un objeto)
// =====================================================================

/**
 * Cuenta cuántos productos hay de cada categoría.
 * @param {Object[]} productos
 * @returns {Object} Ej: { Periféricos: 3, Audio: 2 }
 */
export function contarPorCategoria(productos) {
  // reduce recorre el array acumulando un resultado.
  // "cuenta" es el objeto acumulador, empieza vacío ({}).
  const resultado = productos.reduce(function (cuenta, p) {
    // Cuántos llevo de esta categoría (0 si aún no he visto ninguno).
    let llevo = 0;
    if (cuenta[p.categoria] !== undefined) {
      llevo = cuenta[p.categoria];
    }

    // [p.categoria] usa el VALOR de la variable como nombre de la propiedad.
    // Creo un objeto nuevo en cada vuelta (sin modificar el anterior).
    const nuevaCuenta = Object.assign({}, cuenta);
    nuevaCuenta[p.categoria] = llevo + 1;
    return nuevaCuenta;
  }, {});

  return resultado;
}

/**
 * Dinero que hay en el almacén: suma de precio × stock de cada producto.
 * @param {Object[]} productos
 * @returns {number} Valor total en euros (2 decimales)
 */
export function valorAlmacen(productos) {
  // total empieza en 0 y en cada vuelta le sumo precio × stock.
  const total = productos.reduce(function (acumulado, p) {
    return acumulado + p.precio * p.stock;
  }, 0);

  return redondear(total);
}

/**
 * Suma de las unidades de todos los productos.
 * @param {Object[]} productos
 * @returns {number}
 */
export function unidadesTotales(productos) {
  const total = productos.reduce(function (acumulado, p) {
    return acumulado + p.stock;
  }, 0);
  return total;
}

/**
 * Precio medio de los productos (0 si la lista está vacía).
 * @param {Object[]} productos
 * @returns {number} 2 decimales
 */
export function precioMedio(productos) {
  // Evito dividir entre 0 si no hay productos.
  if (productos.length === 0) {
    return 0;
  }

  const sumaPrecios = productos.reduce(function (acumulado, p) {
    return acumulado + p.precio;
  }, 0);

  return redondear(sumaPrecios / productos.length);
}

/**
 * Devuelve el producto con el precio más alto.
 * @param {Object[]} productos
 * @returns {Object|null} El producto, o null si la lista está vacía
 */
export function productoMasCaro(productos) {
  // El acumulador "masCaro" guarda el mejor candidato hasta ahora.
  // Empieza en null (aún no hay ninguno).
  const resultado = productos.reduce(function (masCaro, p) {
    if (masCaro === null || p.precio > masCaro.precio) {
      return p;
    } else {
      return masCaro;
    }
  }, null);

  return resultado;
}

/**
 * Resumen general de la tienda.
 * @param {Object[]} productos
 * @returns {Object} Datos clave de la tienda
 */
export function resumenTienda(productos) {
  // Reutilizo las funciones de arriba, así no repito código.
  return {
    totalProductos: productos.length,
    unidades: unidadesTotales(productos),
    valorAlmacen: valorAlmacen(productos),
    precioMedio: precioMedio(productos),
    masCaro: productoMasCaro(productos),
    agotados: productosAgotados(productos).length,
    enOferta: productosEnOferta(productos).length,
    porCategoria: contarPorCategoria(productos)
  };
}


// =====================================================================
// FAMILIA 5: VALIDAR (devuelven un array de errores)
// =====================================================================

// Lista de reglas. Cada regla tiene:
//  - hayError: función que devuelve true si el dato está MAL
//  - mensaje: el texto del error
// No lleva export: es un dato interno del servicio.
const reglas = [
  {
    hayError: function (p) {
      return typeof p.nombre !== 'string' || p.nombre.trim() === '';
    },
    mensaje: 'El nombre es obligatorio'
  },
  {
    hayError: function (p) {
      // includes comprueba que la categoría esté en la lista permitida.
      return !CATEGORIAS.includes(p.categoria);
    },
    mensaje: 'La categoría no es válida'
  },
  {
    hayError: function (p) {
      return typeof p.precio !== 'number' || !(p.precio > 0);
    },
    mensaje: 'El precio debe ser un número mayor que 0'
  },
  {
    hayError: function (p) {
      // Number.isInteger comprueba que sea un entero (sin decimales).
      return !Number.isInteger(p.stock) || p.stock < 0;
    },
    mensaje: 'El stock debe ser un número entero mayor o igual que 0'
  },
  {
    hayError: function (p) {
      return typeof p.enOferta !== 'boolean';
    },
    mensaje: 'enOferta debe ser true o false'
  }
];

/**
 * Comprueba si los datos de un producto son correctos.
 * @param {Object} datos - producto a validar
 * @returns {string[]} Lista de errores ([] si todo es correcto)
 */
export function validarProducto(datos) {
  // Paso 1: me quedo solo con las reglas que DETECTAN un error.
  const reglasIncumplidas = reglas.filter(function (regla) {
    return regla.hayError(datos);
  });

  // Paso 2: de cada regla incumplida, saco solo su mensaje.
  const errores = reglasIncumplidas.map(function (regla) {
    return regla.mensaje;
  });

  return errores;
}
