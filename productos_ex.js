// =====================================================================
// SERVICIO DE PRODUCTOS - FUNCIONES DE LA LISTA DEL EXAMEN
// =====================================================================
// Reglas que seguimos en TODAS las funciones:
//  1) El array "productos" va siempre como primer parámetro.
//  2) NUNCA modificamos el array recibido (nada de push, splice...).
//  3) NUNCA modificamos un objeto recibido (nada de p.stock = 0).
//  4) Siempre devolvemos algo NUEVO (array u objeto).
//  5) Las funciones no hacen console.log: solo reciben y devuelven datos.
//
// Equivalencias por si tu profe usa otra forma:
//   Object.assign({}, p, cambios)  ES LO MISMO QUE  { ...p, ...cambios }
//   productos.concat(nuevo)        ES LO MISMO QUE  [...productos, nuevo]
// =====================================================================


// ---------------------------------------------------------------------
// 1) agregarProducto
// Añade un producto nuevo con un id que no exista ya.
// Devuelve: array nuevo con el producto añadido al final.
// ---------------------------------------------------------------------
export function agregarProducto(productos, datos) {
  // Paso 1: buscar el id más grande que existe ahora mismo.
  // Empiezo en 0 por si el array estuviera vacío.
  let mayorId = 0;

  // for recorre el array posición por posición (0, 1, 2...)
  for (let i = 0; i < productos.length; i++) {
    // Si el id de este producto es mayor que el mayor que llevo...
    if (productos[i].id > mayorId) {
      // ...lo guardo como nuevo mayor
      mayorId = productos[i].id;
    }
  }

  // Paso 2: el id del producto nuevo es el mayor + 1 (así no se repite)
  const nuevoId = mayorId + 1;

  // Paso 3: creo el producto nuevo.
  // Copio los datos recibidos {} y les añado el id.
  const productoNuevo = Object.assign({}, datos, { id: nuevoId });

  // Paso 4: devuelvo un array NUEVO con todos los anteriores + el nuevo.
  // concat NO modifica el original (push sí, por eso no lo usamos).
  return productos.concat(productoNuevo);
}


// ---------------------------------------------------------------------
// 2) actualizarProducto
// Cambia uno o varios campos de un producto (nombre, precio...).
// Devuelve: array nuevo con ese producto modificado.
// ---------------------------------------------------------------------
export function actualizarProducto(productos, id, cambios) {
  // map recorre TODOS los productos y devuelve un array nuevo
  // con el mismo número de elementos.
  // "p" es el producto que se está mirando en cada vuelta.
  const resultado = productos.map(function (p) {

    // ¿Es el producto que quiero cambiar?
    // Number() convierte '3' (texto) en 3 (número) para comparar bien.
    if (Number(p.id) === Number(id)) {
      // SÍ: creo un objeto nuevo con los datos de p
      // y encima pongo los cambios (lo que venga en "cambios" sobrescribe).
      return Object.assign({}, p, cambios);
    } else {
      // NO: lo devuelvo igual que estaba.
      return p;
    }
  });

  return resultado;
}


// ---------------------------------------------------------------------
// 3) eliminarProducto
// Quita un producto de la lista.
// Devuelve: array nuevo sin ese producto.
// ---------------------------------------------------------------------
export function eliminarProducto(productos, id) {
  // filter recorre los productos y se queda SOLO con los que
  // cumplan la condición (los que den true).
  const resultado = productos.filter(function (p) {

    // !== significa "es distinto de".
    // Me quedo con los productos cuyo id es DISTINTO al que quiero eliminar.
    // Así, el que tiene ese id da false y desaparece.
    return Number(p.id) !== Number(id);
  });

  // Devuelvo el array nuevo (el original no se toca).
  return resultado;
}


// ---------------------------------------------------------------------
// 4) reponerStock
// Suma unidades al stock de un producto (llega mercancía).
// Devuelve: array nuevo con el stock actualizado.
// ---------------------------------------------------------------------
export function reponerStock(productos, id, cantidad) {
  const resultado = productos.map(function (p) {

    // ¿Es el producto al que llega mercancía?
    if (Number(p.id) === Number(id)) {
      // Calculo el stock nuevo: el que había + lo que llega.
      const nuevoStock = p.stock + cantidad;

      // Copia del producto con el stock cambiado.
      return Object.assign({}, p, { stock: nuevoStock });
    } else {
      // No es: se queda igual.
      return p;
    }
  });

  return resultado;
}


// ---------------------------------------------------------------------
// 5) venderProducto
// Resta unidades al stock. Si se piden más de las que hay,
// NO se vende y el producto queda igual (nunca hay stock negativo).
// Devuelve: array nuevo.
// ---------------------------------------------------------------------
export function venderProducto(productos, id, cantidad) {
  const resultado = productos.map(function (p) {

    // Dos preguntas que tienen que cumplirse a la vez:
    // 1) ¿es el producto que se vende?
    const esElProducto = Number(p.id) === Number(id);
    // 2) ¿hay unidades suficientes? (>= significa "mayor o igual")
    const hayStockSuficiente = p.stock >= cantidad;

    // && significa "Y": las dos tienen que ser true.
    if (esElProducto && hayStockSuficiente) {
      // Resto las unidades vendidas.
      const nuevoStock = p.stock - cantidad;
      return Object.assign({}, p, { stock: nuevoStock });
    } else {
      // O no es el producto, o no hay stock: no se toca.
      return p;
    }
  });

  return resultado;
}


// ---------------------------------------------------------------------
// 6) cambiarOferta
// Pone en oferta un producto, o lo quita si ya lo estaba.
// Devuelve: array nuevo.
// ---------------------------------------------------------------------
export function cambiarOferta(productos, id) {
  const resultado = productos.map(function (p) {

    if (Number(p.id) === Number(id)) {
      // ! invierte un booleano:
      // si estaba en oferta (true) pasa a false, y al revés.
      const ofertaNueva = !p.enOferta;

      return Object.assign({}, p, { enOferta: ofertaNueva });
    } else {
      return p;
    }
  });

  return resultado;
}


// ---------------------------------------------------------------------
// 7) aplicarDescuento
// Rebaja el precio de TODOS los productos de una categoría.
// Devuelve: array nuevo con los precios rebajados (2 decimales).
// ---------------------------------------------------------------------
export function aplicarDescuento(productos, categoria, porcentaje) {
  const resultado = productos.map(function (p) {

    // Aquí NO comparo el id, comparo la categoría:
    // el descuento afecta a VARIOS productos.
    if (p.categoria === categoria) {

      // Si el descuento es 10%, el multiplicador es 1 - 10/100 = 0.9
      const multiplicador = 1 - porcentaje / 100;

      // Precio con el descuento aplicado (puede tener muchos decimales).
      const precioConDescuento = p.precio * multiplicador;

      // Redondeo a 2 decimales:
      // multiplico por 100, redondeo, y divido entre 100.
      // Ej: 71.991 → 7199.1 → 7199 → 71.99
      const precioRedondeado = Math.round(precioConDescuento * 100) / 100;

      return Object.assign({}, p, { precio: precioRedondeado });
    } else {
      // Otra categoría: no se toca.
      return p;
    }
  });

  return resultado;
}


// ---------------------------------------------------------------------
// 8) obtenerProductoPorId
// Busca UN producto concreto.
// Devuelve: el producto, o null si no existe.
// ---------------------------------------------------------------------
export function obtenerProductoPorId(productos, id) {
  // find recorre el array y devuelve el PRIMER producto que cumpla
  // la condición. Si ninguno la cumple, devuelve undefined.
  const encontrado = productos.find(function (p) {
    return Number(p.id) === Number(id);
  });

  // Nuestra regla es devolver null (no undefined) si no existe.
  if (encontrado === undefined) {
    return null;
  } else {
    return encontrado;
  }
}


// ---------------------------------------------------------------------
// 9) buscarProductos
// Busca productos cuyo nombre contenga un texto (sin importar mayúsculas).
// Si el texto está vacío, devuelve todos.
// Devuelve: array nuevo ([] si no hay coincidencias).
// ---------------------------------------------------------------------
export function buscarProductos(productos, texto = '') {
  // texto = '' es un valor por defecto: si no me pasan texto,
  // se usa un texto vacío.

  // Preparo el texto: trim() quita espacios de los lados
  // y toLowerCase() lo pasa a minúsculas.
  const textoLimpio = texto.trim().toLowerCase();

  const resultado = productos.filter(function (p) {
    // También paso el nombre a minúsculas para que
    // "TECLADO" encuentre "Teclado".
    const nombreMinusculas = p.nombre.toLowerCase();

    // includes responde true si el nombre CONTIENE el texto.
    // Con texto vacío, includes('') da true siempre,
    // así que devuelve todos los productos.
    return nombreMinusculas.includes(textoLimpio);
  });

  return resultado;
}


// ---------------------------------------------------------------------
// 10) filtrarPorCategoria
// Devuelve solo los productos de una categoría.
// La palabra 'Todas' significa "sin filtrar".
// Devuelve: array nuevo.
// ---------------------------------------------------------------------
export function filtrarPorCategoria(productos, categoria = 'Todas') {
  if (categoria === 'Todas') {
    // slice() sin parámetros hace una copia del array.
    // Devuelvo copia (no el original) para no arriesgar modificaciones.
    return productos.slice();
  } else {
    // Me quedo solo con los productos de esa categoría.
    const resultado = productos.filter(function (p) {
      return p.categoria === categoria;
    });
    return resultado;
  }
}
