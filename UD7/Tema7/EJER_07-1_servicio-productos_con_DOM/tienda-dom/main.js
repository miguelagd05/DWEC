// ==================================================
// IMPORTACIONES
// ==================================================

// Importamos los datos originales.
import { productos, CATEGORIAS } from './productos.js';

// Importamos las funciones del servicio.
// "as" permite utilizar una función con otro nombre.

import {
    calcularValorAlmacen as valorAlmacen,
    calcularPrecioMedio as precioMedio,
    obtenerProductoMasCaro as productoMasCaro,
    contarPorCategoria,
    productosAgotados,
    productosEnOferta,
    obtenerProductoPorId,
    buscarPorNombre as buscarProductos,
    filtrarPorCategoria,
    ordenarProductos,
    obtenerResumenTienda as resumenTienda,
    validarProducto,
    agregarProducto,
    eliminarProducto,
    venderStock as venderProducto,
    reponerStock,
    aplicarDescuento,
    cambiarOferta
} from './servicio-productos.js';


// Importamos las funciones que modifican el HTML.

import {
    formatearPrecio,
    mostrarLista,
    mostrarPares,
    mostrarTablaPares,
    rellenarSelect,
    marcarResultado,
    crearFila,
    pintarTabla,
    filaDe,
    ponerInsignia,
    mostrarMensaje
} from './vista.js';


// ==================================================
// ESTADO DE LA APLICACIÓN
// ==================================================

// Inventario guarda los productos actuales.
// Utilizamos let porque el array puede cambiar.

let inventario = productos;


// ==================================================
// CAPTURAR ELEMENTOS
// ==================================================

// Función auxiliar que proporciona el profesor.
// Permite escribir $('nombre') en lugar de
// document.getElementById('nombre').

// No se pone # delante del id.

const $ = (id) => document.getElementById(id);


// ==================================================
// PARTE 1: MOSTRAR RESULTADOS
// ==================================================


// ==================================================
// EJERCICIO 1: VALOR DEL ALMACÉN (YA RESUELTO)
// ==================================================

$('btn-valor').addEventListener('click', () => {

    // Llamamos al servicio para calcular el valor.
    const valor = valorAlmacen(inventario);

    // Mostramos el número con formato de euros.
    $('salida-valor').textContent = formatearPrecio(valor);

});


// ==================================================
// EJERCICIO 2: PRECIO MEDIO
// ==================================================

$('btn-media').addEventListener('click', () => {

    // La función devuelve un número.
    const media = precioMedio(inventario);

    // Insertamos el resultado en el HTML.
    $('salida-media').textContent = formatearPrecio(media);

});


// ==================================================
// EJERCICIO 3: PRODUCTO MÁS CARO
// ==================================================

$('btn-caro').addEventListener('click', () => {

    // La función devuelve un objeto o null.
    const caro = productoMasCaro(inventario);

    // Comprobamos si existe algún producto.
    if (caro === null) {

        $('salida-caro').textContent = 'No hay productos';

    } else {

        // Accedemos a las propiedades del objeto.
        $('salida-caro').textContent =
            caro.nombre + ' · ' +
            formatearPrecio(caro.precio);

    }

});


// ==================================================
// EJERCICIO 4: PRODUCTOS POR CATEGORÍA
// ==================================================

$('btn-categorias').addEventListener('click', () => {

    // La función devuelve un objeto.
    // Ejemplo: { Audio: 2, Monitores: 2 }

    const categorias = contarPorCategoria(inventario);


    // Object.entries convierte el objeto en parejas.
    // Ejemplo: [['Audio', 2], ['Monitores', 2]]

    // map convierte cada pareja en un texto.
    // Ejemplo: 'Audio: 2'

    const textos = Object.entries(categorias).map(
        ([categoria, cantidad]) => categoria + ': ' + cantidad
    );


    // Mostrar un li por cada texto.
    mostrarLista($('lista-categorias'), textos);

});


// ==================================================
// EJERCICIO 5: PRODUCTOS AGOTADOS
// ==================================================

$('btn-agotados').addEventListener('click', () => {

    // Obtener un array de productos agotados.
    const agotados = productosAgotados(inventario);

    // Obtener únicamente sus nombres.
    const nombres = agotados.map(p => p.nombre);

    // Mostrar los nombres en una lista.
    // El tercer parámetro es el mensaje si está vacía.

    mostrarLista(
        $('lista-agotados'),
        nombres,
        'No hay productos agotados'
    );

});


// ==================================================
// EJERCICIO 6: PRODUCTOS EN OFERTA
// ==================================================

$('btn-ofertas').addEventListener('click', () => {

    // Obtener los productos en oferta.
    const ofertas = productosEnOferta(inventario);

    // Transformar cada objeto en un texto
    // con su nombre y su precio.

    const textos = ofertas.map(
        p => p.nombre + ' · ' + formatearPrecio(p.precio)
    );

    mostrarLista($('lista-ofertas'), textos);

});


// ==================================================
// EJERCICIO 7: FICHA DE UN PRODUCTO
// ==================================================

$('btn-ficha').addEventListener('click', () => {

    // Recoger el id del input.
    // Tu servicio acepta el id como texto.

    const id = $('id-ficha').value;

    // Buscar el producto.
    const producto = obtenerProductoPorId(inventario, id);


    // Si no existe, mostrar una pareja de error.
    if (producto === null) {

        mostrarPares($('ficha'), [
            ['Error', 'No existe ningún producto con id ' + id]
        ]);

        return;
    }


    // Crear parejas de nombre y valor.
    // mostrarPares creará los dt y dd correspondientes.

    const pares = [
        ['Nombre', producto.nombre],
        ['Categoría', producto.categoria],
        ['Precio', formatearPrecio(producto.precio)],
        ['Stock', producto.stock + ' uds.'],
        ['En oferta', producto.enOferta ? 'Sí' : 'No']
    ];


    mostrarPares($('ficha'), pares);

});


// ==================================================
// EJERCICIO 8: BUSCAR POR NOMBRE
// ==================================================

$('btn-buscar').addEventListener('click', () => {

    // Recoger el texto introducido.
    const texto = $('texto-busqueda').value;

    // Buscar productos que coincidan.
    // Realmente llamamos a buscarPorNombre,
    // pero lo hemos importado como buscarProductos.

    const encontrados = buscarProductos(inventario, texto);

    // Obtener solamente los nombres.
    const nombres = encontrados.map(p => p.nombre);

    mostrarLista($('lista-busqueda'), nombres);

});


// ==================================================
// EJERCICIO 9: FILTRAR POR CATEGORÍA
// ==================================================

// Rellenar el select al cargar la página.
// Se hace fuera del evento.

rellenarSelect(
    $('select-categoria'),
    ['todas', ...CATEGORIAS]
);


$('btn-filtrar').addEventListener('click', () => {

    // Recoger la opción seleccionada.
    let categoria = $('select-categoria').value;


    // ADAPTACIÓN A TU SERVICIO:
    // Tu función reconoce 'Todas' con mayúscula.

    if (categoria === 'todas') {
        categoria = 'Todas';
    }


    // Llamar al servicio.
    const filtrados = filtrarPorCategoria(
        inventario, categoria
    );

    // Obtener los nombres.
    const nombres = filtrados.map(p => p.nombre);

    mostrarLista($('lista-filtrada'), nombres);

});


// ==================================================
// EJERCICIO 10: ORDENAR LA LISTA
// ==================================================

// Capturar todos los botones con esa clase.
const botonesOrdenar = document.querySelectorAll(
    '.btn-ordenar'
);


// Función compartida por los tres botones.

function manejarOrden(evento) {

    // Leer el atributo data-campo del botón.
    // Puede valer nombre, precio o stock.

    const campo = evento.currentTarget.dataset.campo;


    // Tu servicio ordena ascendentemente por defecto.
    const ordenados = ordenarProductos(inventario, campo);


    // Transformar los productos en textos.
    const textos = ordenados.map(p => {

        // Si ordenamos por stock, mostramos unidades.
        if (campo === 'stock') {

            return p.nombre + ' (' + p.stock + ' uds.)';

        }

        // En los demás casos mostramos el precio.
        return p.nombre + ' · ' + formatearPrecio(p.precio);

    });


    mostrarLista($('lista-ordenada'), textos);

}


// Asignar la misma función a todos los botones.

botonesOrdenar.forEach(boton => {

    boton.addEventListener('click', manejarOrden);

});


// ==================================================
// EJERCICIO 11: RESUMEN DE LA TIENDA
// ==================================================

$('btn-resumen').addEventListener('click', () => {

    // Obtener el objeto que devuelve tu servicio.
    const resumen = resumenTienda(inventario);


    // ADAPTACIÓN A TU SERVICIO:
    // Utilizamos los nombres reales de sus propiedades.

    const etiquetas = {
        totalProductos: 'Productos',
        unidadesTotales: 'Unidades en stock',
        productosAgotados: 'Agotados',
        productosEnOferta: 'En oferta',
        valorAlmacen: 'Valor del almacén',
        precioMedio: 'Precio medio'
    };


    // Object.entries convierte el objeto en parejas.
    // Solo utilizamos las propiedades solicitadas
    // en el enunciado.

    const pares = Object.entries(etiquetas).map(
        ([clave, etiqueta]) => {

            // Obtener el valor correspondiente.
            let valor = resumen[clave];

            // Dar formato a los precios.
            if (
                clave === 'valorAlmacen' ||
                clave === 'precioMedio'
            ) {

                valor = formatearPrecio(valor);

            }

            return [etiqueta, valor];

        }
    );


    // Capturar el cuerpo de la tabla.
    const cuerpo = document.querySelector(
        '#tabla-resumen tbody'
    );

    // Crear una fila por cada pareja.
    mostrarTablaPares(cuerpo, pares);

});


// ==================================================
// EJERCICIO 12: ALTA DE UN PRODUCTO
// ==================================================

// Rellenar el select al cargar la página.
rellenarSelect($('alta-categoria'), CATEGORIAS);


$('btn-alta').addEventListener('click', () => {

    // ADAPTACIÓN A TU SERVICIO:
    // Tu función agregarProducto no genera el id.
    // Tenemos que generarlo nosotros.

    // map obtiene todos los identificadores.
    // Math.max obtiene el mayor.
    // Sumamos 1 para conseguir un id nuevo.

    const nuevoId = Math.max(
        0, ...inventario.map(p => p.id)
    ) + 1;


    // Crear el objeto con los datos del formulario.

    const datos = {

        id: nuevoId,

        nombre: $('alta-nombre').value.trim(),

        categoria: $('alta-categoria').value,

        precio: Number($('alta-precio').value),

        stock: Number($('alta-stock').value),

        // Tu validación exige que exista esta propiedad.
        enOferta: false

    };


    // ADAPTACIÓN A TU SERVICIO:
    // validarProducto recibe dos parámetros:
    // el inventario y el nuevo producto.

    const errores = validarProducto(inventario, datos);


    // Capturar la lista de salida.
    const salida = $('salida-alta');


    // Si hay errores, mostrarlos.
    if (errores.length > 0) {

        mostrarLista(salida, errores);

        marcarResultado(salida, false);

        return;

    }


    // Si no hay errores, agregar el producto.
    // Guardamos el nuevo array en inventario.

    inventario = agregarProducto(inventario, datos);


    // Mostrar el mensaje de éxito.
    mostrarLista(salida, [
        'Alta correcta: ' + datos.nombre +
        ' con id ' + datos.id
    ]);

    marcarResultado(salida, true);


    // Añadir la nueva fila sin repintar toda la tabla.
    // Así conservamos las clases e insignias anteriores.

    const cuerpo = document.querySelector(
        '#tabla-productos tbody'
    );

    cuerpo.appendChild(crearFila(datos));

});


// ==================================================
// PARTE 2: MODIFICAR LA TABLA
// ==================================================


// ==================================================
// EJERCICIO 13: PINTAR LA TABLA
// ==================================================

// Mostrar los productos al cargar la página.
// No necesitamos ningún evento.

pintarTabla(inventario);


// ==================================================
// EJERCICIO 14: MARCAR LOS AGOTADOS
// ==================================================

// Creamos una función independiente porque
// también la utilizaremos en el ejercicio 17.

function marcarAgotados() {

    // Obtener los productos agotados.
    const agotados = productosAgotados(inventario);


    // Capturar todas las filas de la tabla.
    const filas = document.querySelectorAll(
        '#tabla-productos tbody tr'
    );


    filas.forEach(fila => {

        // Leer el identificador de la fila.
        const id = fila.dataset.id;


        // some devuelve true si encuentra algún
        // producto agotado con ese id.

        const estaAgotado = agotados.some(
            p => String(p.id) === id
        );


        // toggle añade la clase si es true.
        // Si es false, elimina la clase.

        fila.classList.toggle('agotado', estaAgotado);

    });

}


// Ejecutar la función al pulsar el botón.

$('btn-marcar-agotados').addEventListener(
    'click', marcarAgotados
);


// ==================================================
// EJERCICIO 15: INSIGNIAS DE OFERTA
// ==================================================

$('btn-insignias').addEventListener('click', () => {

    // Obtener los productos en oferta.
    const ofertas = productosEnOferta(inventario);

    // Añadir una insignia a cada uno.
    ofertas.forEach(p => {

        ponerInsignia(p.id, true);

    });

});


// ==================================================
// EJERCICIO 16: RETIRAR UN PRODUCTO
// ==================================================

$('btn-eliminar').addEventListener('click', () => {

    // Recoger el identificador.
    const id = $('id-eliminar').value;


    // Buscar el producto antes de eliminarlo.
    const producto = obtenerProductoPorId(inventario, id);


    // Comprobar si existe.
    if (producto === null) {

        mostrarMensaje(
            'No existe ningún producto con id ' + id,
            false
        );

        return;

    }


    // Eliminar el producto del inventario.
    inventario = eliminarProducto(inventario, id);


    // Localizar su fila en el HTML.
    const fila = filaDe(id);


    // Eliminar únicamente esa fila.
    if (fila !== null) {

        fila.remove();

    }


    mostrarMensaje('Retirado: ' + producto.nombre);

});


// ==================================================
// EJERCICIO 17: VENDER Y REPONER
// ==================================================

// Esta función recibe otra función como parámetro.
// operacion será venderProducto o reponerStock.

function modificarStock(operacion) {

    // Recoger los datos de los inputs.
    const id = $('id-stock').value;

    const cantidad = Number($('cantidad-stock').value);


    // Buscar el producto original.
    const producto = obtenerProductoPorId(inventario, id);


    // Comprobar si existe.
    if (producto === null) {

        mostrarMensaje(
            'No existe ningún producto con id ' + id,
            false
        );

        return;

    }


    // Ejecutar la función recibida como parámetro.
    const nuevoInventario = operacion(
        inventario, id, cantidad
    );


    // Si devuelve exactamente el mismo array,
    // significa que no ha podido realizar la operación.

    if (nuevoInventario === inventario) {

        if (operacion === venderProducto) {

            mostrarMensaje(
                'No se pueden vender ' + cantidad +
                ' uds. de ' + producto.nombre +
                ' (stock: ' + producto.stock + ')',
                false
            );

        } else {

            mostrarMensaje(
                'No se pueden reponer ' + cantidad +
                ' uds. de ' + producto.nombre,
                false
            );

        }

        return;

    }


    // Guardar el nuevo inventario.
    inventario = nuevoInventario;


    // Buscar el producto actualizado.
    const actualizado = obtenerProductoPorId(
        inventario, id
    );


    // Localizar su fila.
    const fila = filaDe(id);


    // Modificar solamente la celda del stock.
    if (fila !== null) {

        const celda = fila.querySelector('.celda-stock');

        celda.textContent = actualizado.stock;

    }


    // Actualizar las clases de los agotados.
    marcarAgotados();


    mostrarMensaje(
        actualizado.nombre + ': ahora hay ' +
        actualizado.stock + ' uds.'
    );

}


// Botón vender.
// venderProducto es el alias de venderStock.

$('btn-vender').addEventListener('click', () => {

    modificarStock(venderProducto);

});


// Botón reponer.

$('btn-reponer').addEventListener('click', () => {

    modificarStock(reponerStock);

});


// ==================================================
// EJERCICIO 18: REBAJAS POR CATEGORÍA
// ==================================================

// Rellenar el desplegable al cargar.
rellenarSelect($('descuento-categoria'), CATEGORIAS);


$('btn-descuento').addEventListener('click', () => {

    // Recoger los datos.
    const categoria = $('descuento-categoria').value;

    const porcentaje = Number(
        $('descuento-porcentaje').value
    );


    // ADAPTACIÓN A TU SERVICIO:
    // Tu función permite el 0 %, pero el enunciado
    // exige un porcentaje entre 1 y 100.

    if (
        !Number.isFinite(porcentaje) ||
        porcentaje < 1 ||
        porcentaje > 100
    ) {

        mostrarMensaje(
            'El porcentaje debe estar entre 1 y 100',
            false
        );

        return;

    }


    // Aplicar el descuento.
    const nuevoInventario = aplicarDescuento(
        inventario, categoria, porcentaje
    );


    // Comprobar si el servicio rechazó la operación.
    if (nuevoInventario === inventario) {

        mostrarMensaje(
            'El porcentaje debe estar entre 1 y 100',
            false
        );

        return;

    }


    // Guardar el nuevo inventario.
    inventario = nuevoInventario;


    // Recorrer los productos.
    inventario.forEach(p => {

        // Solo modificar los de la categoría seleccionada.
        if (p.categoria === categoria) {

            const fila = filaDe(p.id);

            if (fila !== null) {

                // Localizar la celda del precio.
                const celda = fila.querySelector(
                    '.celda-precio'
                );

                // Cambiar el precio.
                celda.textContent = formatearPrecio(p.precio);

                // Añadir la clase CSS.
                celda.classList.add('rebajado');

            }

        }

    });


    mostrarMensaje(
        'Descuento del ' + porcentaje +
        '% aplicado a ' + categoria
    );

});


// ==================================================
// EJERCICIO 19: PONER O QUITAR OFERTA
// ==================================================

$('btn-oferta').addEventListener('click', () => {

    // Recoger el id.
    const id = $('id-oferta').value;


    // Buscar el producto.
    const producto = obtenerProductoPorId(inventario, id);


    // Comprobar si existe.
    if (producto === null) {

        mostrarMensaje(
            'No existe ningún producto con id ' + id,
            false
        );

        return;

    }


    // ADAPTACIÓN A TU SERVICIO:
    // cambiarOferta recibe tres parámetros.
    // El tercero indica el nuevo estado de oferta.

    // !true devuelve false.
    // !false devuelve true.

    const nuevaOferta = !producto.enOferta;


    inventario = cambiarOferta(
        inventario, id, nuevaOferta
    );


    // Añadir o quitar la insignia.
    ponerInsignia(id, nuevaOferta);


    // Mostrar el mensaje correspondiente.
    if (nuevaOferta) {

        mostrarMensaje(
            producto.nombre + ' está en oferta'
        );

    } else {

        mostrarMensaje(
            producto.nombre + ' ya no está en oferta'
        );

    }

});


// ==================================================
// EJERCICIO 20: ORDENAR LA TABLA
// ==================================================

$('btn-ordenar-tabla').addEventListener('click', () => {

    // Recoger el campo por el que ordenar.
    const campo = $('orden-campo').value;


    // Recoger el estado de la casilla.
    // checked devuelve true o false.

    const descendente = $('orden-descendente').checked;


    // ADAPTACIÓN A TU SERVICIO:
    // ordenarProductos recibe 'asc' o 'desc',
    // no un booleano.

    const direccion = descendente ? 'desc' : 'asc';


    // Obtener los productos ordenados.
    const ordenados = ordenarProductos(
        inventario, campo, direccion
    );


    // Capturar el cuerpo de la tabla.
    const cuerpo = document.querySelector(
        '#tabla-productos tbody'
    );


    // Recorrer los productos en el nuevo orden.
    ordenados.forEach(p => {

        // Localizar su fila existente.
        const fila = filaDe(p.id);

        if (fila !== null) {

            // append mueve una fila que ya existe.
            // Conserva sus clases, estilos e insignias.

            cuerpo.append(fila);

        }

    });


    mostrarMensaje('Tabla ordenada por ' + campo);

});


// ==================================================
// EJERCICIO 21: DESTACAR EL MÁS CARO
// ==================================================

$('btn-mas-caro').addEventListener('click', () => {

    // Capturar todas las filas.
    const filas = document.querySelectorAll(
        '#tabla-productos tbody tr'
    );


    // Eliminar los estilos anteriores.
    filas.forEach(fila => {

        fila.style.backgroundColor = '';

        fila.style.fontWeight = '';

    });


    // Obtener el producto más caro.
    const caro = productoMasCaro(inventario);


    // Comprobar si hay productos.
    if (caro === null) {

        mostrarMensaje('No hay productos', false);

        return;

    }


    // Localizar su fila.
    const fila = filaDe(caro.id);


    // Aplicar estilos directamente.
    if (fila !== null) {

        fila.style.backgroundColor = '#fff3c4';

        fila.style.fontWeight = 'bold';

    }


    mostrarMensaje(
        'El más caro es ' + caro.nombre +
        ' · ' + formatearPrecio(caro.precio)
    );

});


// ==================================================
// EJERCICIO 22: RESTAURAR
// ==================================================

$('btn-restaurar').addEventListener('click', () => {

    // Recuperar los productos originales.
    inventario = productos;


    // Volver a crear todas las filas.
    // Desaparecen las clases, estilos e insignias.

    pintarTabla(inventario);


    mostrarMensaje(
        'Tabla restaurada con los productos originales'
    );

});