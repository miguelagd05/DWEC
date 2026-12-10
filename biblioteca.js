// =====================================================================
// SOLUCIÓN: SERVICIO DE UNA BIBLIOTECA
// =====================================================================
// ENUNCIADO
// Una biblioteca quiere gestionar sus libros. Programa las 10 funciones
// de abajo. Cada una recibe el array "libros" y devuelve datos NUEVOS.
//
// REGLAS (iguales que en el ejercicio de la tienda)
//  - PROHIBIDO: push, pop, shift, unshift, splice.
//  - PROHIBIDO: sort o reverse sobre el array recibido (copia antes).
//  - PROHIBIDO: asignar propiedades (libro.disponible = false).
//  - PROHIBIDO: console.log dentro de las funciones.
//  - Los ids pueden llegar como texto ('3') o número (3).
//
// ARCHIVO DE SOLUCIÓN: intenta hacer el ejercicio ANTES de mirarlo.
//  Ejecuta:  node solucion-biblioteca.js
//  4) Compara cada salida con lo que dice "Espero".
//  Hazlas de UNA en UNA. No pases a la siguiente hasta que funcione.
// =====================================================================


// =====================================================================
// CHULETA: ¿QUÉ HERRAMIENTA USO?
// =====================================================================
//  ¿Añado un elemento?      → libros.concat(nuevo)
//  ¿Quito elementos?        → filter, quedándome con los que NO son
//  ¿Cambio un elemento?     → map + if/else + Object.assign({}, l, cambio)
//  ¿Busco UNO?              → find (y si da undefined, devolver null)
//  ¿Busco VARIOS?           → filter
//  ¿Ordeno?                 → copia con slice() y DESPUÉS sort
//  ¿Sumo o cuento?          → reduce
//
//  Comparar ids:  Number(l.id) === Number(id)
//  Copiar objeto cambiando algo:
//        Object.assign({}, l, { disponible: false })
//  (es lo mismo que { ...l, disponible: false })
//
//  ESQUELETO DE map (cambiar uno):
//     const resultado = libros.map(function (l) {
//       if (CONDICIÓN) {
//         return Object.assign({}, l, { CAMBIO });
//       } else {
//         return l;
//       }
//     });
//     return resultado;
//
//  ESQUELETO DE filter (quitar o buscar varios):
//     const resultado = libros.filter(function (l) {
//       return CONDICIÓN;
//     });
//     return resultado;
// =====================================================================


// ---------------------------------------------------------------------
// DATOS (no los modifiques)
// ---------------------------------------------------------------------
const libros = [
  { id: 1, titulo: 'El Quijote', autor: 'Cervantes', genero: 'Clásico', paginas: 1100, disponible: true },
  { id: 2, titulo: 'Cien años de soledad', autor: 'García Márquez', genero: 'Novela', paginas: 480, disponible: false },
  { id: 3, titulo: '1984', autor: 'Orwell', genero: 'Ciencia ficción', paginas: 330, disponible: true },
  { id: 4, titulo: 'Dune', autor: 'Herbert', genero: 'Ciencia ficción', paginas: 700, disponible: true },
  { id: 5, titulo: 'La sombra del viento', autor: 'Ruiz Zafón', genero: 'Novela', paginas: 520, disponible: false },
  { id: 6, titulo: 'Fahrenheit 451', autor: 'Bradbury', genero: 'Ciencia ficción', paginas: 250, disponible: true }
];


// =====================================================================
// FUNCIÓN 1: agregarLibro(libros, datos)
// Añade un libro nuevo. Devuelve un array NUEVO.
// =====================================================================
function agregarLibro(libros, datos) {
  // PASO 1: busca el id más grande que hay ahora.
  //         (let mayorId = 0; y un for que recorra libros)
  //
  // PASO 2: el id nuevo es mayorId + 1.
  //
  // PASO 3: crea el libro nuevo copiando "datos" y añadiendo el id:
  //         Object.assign({}, datos, { id: nuevoId })
  //
  // PASO 4: devuelve libros.concat(libroNuevo)

  let mayorId = 0;
  for (let i = 0; i < libros.length; i++) {
    if (libros[i].id > mayorId) {
      mayorId = libros[i].id;
    }
  }
  const nuevoId = mayorId + 1;
  const libroNuevo = Object.assign({}, datos, { id: nuevoId });
  return libros.concat(libroNuevo);
}


// =====================================================================
// FUNCIÓN 2: actualizarLibro(libros, id, cambios)
// Cambia campos de un libro. Devuelve un array NUEVO.
// Si el id no existe, el array queda igual.
// =====================================================================
function actualizarLibro(libros, id, cambios) {
  // PASO 1: usa map para recorrer todos los libros.
  // PASO 2: dentro, if: ¿Number(l.id) === Number(id)?
  // PASO 3: si es, devuelve Object.assign({}, l, cambios)
  // PASO 4: si no es, devuelve l tal cual.
  // PASO 5: devuelve el resultado de map.

  const resultado = libros.map(function (l) {
    if (Number(l.id) === Number(id)) {
      return Object.assign({}, l, cambios);
    } else {
      return l;
    }
  });
  return resultado;
}


// =====================================================================
// FUNCIÓN 3: eliminarLibro(libros, id)
// Quita un libro. Devuelve un array NUEVO.
// =====================================================================
function eliminarLibro(libros, id) {
  // PASO 1: usa filter.
  // PASO 2: la condición es "el id es DISTINTO al que quiero quitar":
  //         Number(l.id) !== Number(id)
  // PASO 3: devuelve el resultado.

  const resultado = libros.filter(function (l) {
    return Number(l.id) !== Number(id);
  });
  return resultado;
}


// =====================================================================
// FUNCIÓN 4: prestarLibro(libros, id)
// Marca un libro como NO disponible (disponible: false).
// Si el libro YA estaba prestado, no cambia nada.
// Devuelve un array NUEVO.
// =====================================================================
function prestarLibro(libros, id) {
  // PASO 1: usa map.
  // PASO 2: guarda dos preguntas en variables:
  //         const esElLibro = Number(l.id) === Number(id);
  //         const estaDisponible = l.disponible === true;
  // PASO 3: if (esElLibro && estaDisponible) → copia con disponible: false
  // PASO 4: else → devuelve l tal cual.

  const resultado = libros.map(function (l) {
    const esElLibro = Number(l.id) === Number(id);
    const estaDisponible = l.disponible === true;

    if (esElLibro && estaDisponible) {
      return Object.assign({}, l, { disponible: false });
    } else {
      return l;
    }
  });
  return resultado;
}


// =====================================================================
// FUNCIÓN 5: devolverLibro(libros, id)
// Marca un libro como disponible (disponible: true).
// Devuelve un array NUEVO.
// =====================================================================
function devolverLibro(libros, id) {
  // Es como la anterior, pero más sencilla: solo comprueba el id
  // y pone disponible: true.

  const resultado = libros.map(function (l) {
    if (Number(l.id) === Number(id)) {
      return Object.assign({}, l, { disponible: true });
    } else {
      return l;
    }
  });
  return resultado;
}


// =====================================================================
// FUNCIÓN 6: obtenerLibroPorId(libros, id)
// Busca UN libro. Devuelve el libro, o null si no existe.
// =====================================================================
function obtenerLibroPorId(libros, id) {
  // PASO 1: usa find con la condición Number(l.id) === Number(id)
  // PASO 2: find devuelve undefined si no encuentra.
  //         Si es undefined, devuelve null. Si no, devuelve el libro.

  const encontrado = libros.find(function (l) {
    return Number(l.id) === Number(id);
  });

  if (encontrado === undefined) {
    return null;
  } else {
    return encontrado;
  }
}


// =====================================================================
// FUNCIÓN 7: buscarLibros(libros, texto = '')
// Devuelve los libros cuyo TÍTULO o AUTOR contenga el texto,
// sin importar mayúsculas. Con texto vacío devuelve todos.
// =====================================================================
function buscarLibros(libros, texto = '') {
  // PASO 1: limpia el texto: texto.trim().toLowerCase()
  // PASO 2: usa filter.
  // PASO 3: dentro, pasa a minúsculas título y autor:
  //         l.titulo.toLowerCase()   l.autor.toLowerCase()
  // PASO 4: devuelve true si CUALQUIERA de los dos incluye el texto:
  //         tituloMinusculas.includes(textoLimpio) || autorMinusculas.includes(textoLimpio)
  //         (|| significa "O")

  const textoLimpio = texto.trim().toLowerCase();

  const resultado = libros.filter(function (l) {
    const tituloMinusculas = l.titulo.toLowerCase();
    const autorMinusculas = l.autor.toLowerCase();

    // || significa "O": basta con que coincida el título o el autor.
    return tituloMinusculas.includes(textoLimpio) || autorMinusculas.includes(textoLimpio);
  });
  return resultado;
}


// =====================================================================
// FUNCIÓN 8: filtrarPorGenero(libros, genero = 'Todos')
// Devuelve los libros de un género. 'Todos' = sin filtrar.
// =====================================================================
function filtrarPorGenero(libros, genero = 'Todos') {
  // PASO 1: if (genero === 'Todos') → devuelve una copia: libros.slice()
  // PASO 2: else → filter con l.genero === genero

  if (genero === 'Todos') {
    return libros.slice();
  } else {
    const resultado = libros.filter(function (l) {
      return l.genero === genero;
    });
    return resultado;
  }
}


// =====================================================================
// FUNCIÓN 9: ordenarLibros(libros, campo = 'titulo', sentido = 'asc')
// Ordena por 'titulo' o 'paginas'. Devuelve una COPIA ordenada.
// =====================================================================
function ordenarLibros(libros, campo = 'titulo', sentido = 'asc') {
  // PASO 1: haz una copia: const copia = libros.slice();
  //         (sort modifica el array, así que NUNCA lo uses sobre "libros")
  // PASO 2: factor: let factor = 1; si sentido === 'desc' → factor = -1
  // PASO 3: copia.sort(function (a, b) { ... })
  //         - si typeof a[campo] === 'string':
  //               return a[campo].localeCompare(b[campo]) * factor;
  //         - si es número:
  //               return (a[campo] - b[campo]) * factor;
  // PASO 4: devuelve la copia.

  const copia = libros.slice();

  let factor = 1;
  if (sentido === 'desc') {
    factor = -1;
  }

  copia.sort(function (a, b) {
    if (typeof a[campo] === 'string') {
      return a[campo].localeCompare(b[campo]) * factor;
    } else {
      return (a[campo] - b[campo]) * factor;
    }
  });

  return copia;
}


// =====================================================================
// FUNCIÓN 10: totalPaginas(libros)
// Devuelve la suma de las páginas de todos los libros (un número).
// =====================================================================
function totalPaginas(libros) {
  // PASO 1: usa reduce con valor inicial 0:
  //         libros.reduce(function (acumulado, l) { ... }, 0)
  // PASO 2: dentro devuelve acumulado + l.paginas
  // PASO 3: devuelve el resultado.

  const total = libros.reduce(function (acumulado, l) {
    return acumulado + l.paginas;
  }, 0);
  return total;
}


// =====================================================================
// PRUEBAS (no hace falta tocarlas)
// Antes de cada una lee "Espero" y compáralo con lo que sale.
// =====================================================================

// Ayudante: saca solo los títulos para leer mejor la salida.
function titulos(lista) {
  return lista.map(function (l) {
    return l.titulo;
  });
}

console.log('--- agregarLibro ---');
const conNuevo = agregarLibro(libros, {
  titulo: 'Neuromante', autor: 'Gibson', genero: 'Ciencia ficción', paginas: 300, disponible: true
});
// Espero: 7 y 7  (7 libros, el último con id 7)
console.log(conNuevo.length, conNuevo[conNuevo.length - 1].id);

console.log('--- actualizarLibro ---');
// Espero: el libro 2 con paginas: 500
console.log(obtenerLibroPorId(actualizarLibro(libros, 2, { paginas: 500 }), 2));
// Caso límite (id 99). Espero: 6
console.log(actualizarLibro(libros, 99, { paginas: 1 }).length);

console.log('--- eliminarLibro ---');
// Espero: 5 libros, sin 'El Quijote'
console.log(titulos(eliminarLibro(libros, 1)));
// Caso límite (id como texto). Espero: 5
console.log(eliminarLibro(libros, '1').length);

console.log('--- prestarLibro ---');
// Espero: el libro 1 con disponible: false
console.log(obtenerLibroPorId(prestarLibro(libros, 1), 1));
// Caso límite (ya prestado). Espero: disponible sigue en false
console.log(prestarLibro(libros, 2)[1].disponible);

console.log('--- devolverLibro ---');
// Espero: true
console.log(devolverLibro(libros, 2)[1].disponible);

console.log('--- obtenerLibroPorId ---');
// Espero: el libro '1984'
console.log(obtenerLibroPorId(libros, '3'));
// Caso límite. Espero: null
console.log(obtenerLibroPorId(libros, 99));

console.log('--- buscarLibros ---');
// Espero: [ '1984' ]  (busca por autor, ignora mayúsculas)
console.log(titulos(buscarLibros(libros, 'ORWELL')));
// Espero: [ 'La sombra del viento' ]  (busca por autor con tilde)
console.log(titulos(buscarLibros(libros, 'zafón')));
// Caso límite (vacío). Espero: 6
console.log(buscarLibros(libros, '').length);
// Caso límite (no existe). Espero: []
console.log(buscarLibros(libros, 'zzz'));

console.log('--- filtrarPorGenero ---');
// Espero: [ '1984', 'Dune', 'Fahrenheit 451' ]
console.log(titulos(filtrarPorGenero(libros, 'Ciencia ficción')));
// Caso límite ('Todos'). Espero: 6
console.log(filtrarPorGenero(libros, 'Todos').length);

console.log('--- ordenarLibros ---');
// Espero: Fahrenheit 451, 1984, Cien años de soledad, La sombra del viento, Dune, El Quijote
console.log(titulos(ordenarLibros(libros, 'paginas')));
// Espero: 1984, Cien años de soledad, Dune, El Quijote, Fahrenheit 451, La sombra del viento
console.log(titulos(ordenarLibros(libros, 'titulo')));
// Espero: El Quijote primero (de mayor a menor)
console.log(titulos(ordenarLibros(libros, 'paginas', 'desc'))[0]);

console.log('--- totalPaginas ---');
// Espero: 3380
console.log(totalPaginas(libros));
// Caso límite (lista vacía). Espero: 0
console.log(totalPaginas([]));

console.log('--- ¿Datos originales intactos? ---');
// Espero: 6 libros, igual que al principio
console.table(libros);
