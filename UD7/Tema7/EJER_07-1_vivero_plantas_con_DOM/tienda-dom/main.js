// ==================================================
// IMPORTACIONES
// ==================================================

// Importamos los datos originales.
import { productos, CATEGORIAS } from './plantas.js';

// Importamos las funciones del servicio.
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
} from './servicio-plantas.js';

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

let inventario = productos;

// ==================================================
// CAPTURAR ELEMENTOS
// ==================================================

const $ = (id) => document.getElementById(id);

// ==================================================
// PARTE 1: MOSTRAR RESULTADOS
// ==================================================

// EJERCICIO 1: VALOR DEL ALMACÉN

$('btn-valor').addEventListener('click', () => {
    const valor = valorAlmacen(inventario);
    $('salida-valor').textContent = formatearPrecio(valor);
});

// EJERCICIO 2: PRECIO MEDIO

$('btn-media').addEventListener('click', () => {
    const media = precioMedio(inventario);
    $('salida-media').textContent = formatearPrecio(media);
});

// EJERCICIO 3: PLANTA MÁS CARA

$('btn-caro').addEventListener('click', () => {
    const caro = productoMasCaro(inventario);

    if (caro === null) {
        $('salida-caro').textContent = 'No hay plantas';
    } else {
        $('salida-caro').textContent =
            caro.nombre + ' · ' +
            formatearPrecio(caro.precio);
    }
});

// EJERCICIO 4: PLANTAS POR CATEGORÍA

$('btn-categorias').addEventListener('click', () => {
    const categorias = contarPorCategoria(inventario);

    const textos = Object.entries(categorias).map(
        ([categoria, cantidad]) => categoria + ': ' + cantidad
    );

    mostrarLista($('lista-categorias'), textos);
});

// EJERCICIO 5: PLANTAS AGOTADAS

$('btn-agotados').addEventListener('click', () => {
    const agotados = productosAgotados(inventario);
    const nombres = agotados.map(p => p.nombre);

    mostrarLista(
        $('lista-agotados'),
        nombres,
        'No hay plantas agotadas'
    );
});

// EJERCICIO 6: PLANTAS EN OFERTA

$('btn-ofertas').addEventListener('click', () => {
    const ofertas = productosEnOferta(inventario);

    const textos = ofertas.map(
        p => p.nombre + ' · ' + formatearPrecio(p.precio)
    );

    mostrarLista($('lista-ofertas'), textos);
});

// EJERCICIO 7: FICHA DE UNA PLANTA

$('btn-ficha').addEventListener('click', () => {
    const id = $('id-ficha').value;
    const producto = obtenerProductoPorId(inventario, id);

    if (producto === null) {
        mostrarPares($('ficha'), [
            ['Error', 'No existe ninguna planta con id ' + id]
        ]);

        return;
    }

    const pares = [
        ['Nombre', producto.nombre],
        ['Categoría', producto.categoria],
        ['Precio', formatearPrecio(producto.precio)],
        ['Stock', producto.stock + ' uds.'],
        ['En oferta', producto.enOferta ? 'Sí' : 'No']
    ];

    mostrarPares($('ficha'), pares);
});

// EJERCICIO 8: BUSCAR PLANTA POR NOMBRE

$('btn-buscar').addEventListener('click', () => {
    const texto = $('texto-busqueda').value;
    const encontrados = buscarProductos(inventario, texto);
    const nombres = encontrados.map(p => p.nombre);

    mostrarLista($('lista-busqueda'), nombres);
});

// EJERCICIO 9: FILTRAR PLANTAS POR CATEGORÍA

rellenarSelect(
    $('select-categoria'),
    ['todas', ...CATEGORIAS]
);

$('btn-filtrar').addEventListener('click', () => {
    let categoria = $('select-categoria').value;

    if (categoria === 'todas') {
        categoria = 'Todas';
    }

    const filtrados = filtrarPorCategoria(
        inventario, categoria
    );

    const nombres = filtrados.map(p => p.nombre);

    mostrarLista($('lista-filtrada'), nombres);
});

// EJERCICIO 10: ORDENAR LA LISTA

const botonesOrdenar = document.querySelectorAll(
    '.btn-ordenar'
);

function manejarOrden(evento) {
    const campo = evento.currentTarget.dataset.campo;
    const ordenados = ordenarProductos(inventario, campo);

    const textos = ordenados.map(p => {
        if (campo === 'stock') {
            return p.nombre + ' (' + p.stock + ' uds.)';
        }

        return p.nombre + ' · ' + formatearPrecio(p.precio);
    });

    mostrarLista($('lista-ordenada'), textos);
}

botonesOrdenar.forEach(boton => {
    boton.addEventListener('click', manejarOrden);
});

// EJERCICIO 11: RESUMEN DE LA TIENDA

$('btn-resumen').addEventListener('click', () => {
    const resumen = resumenTienda(inventario);

    const etiquetas = {
        totalProductos: 'Plantas',
        unidadesTotales: 'Unidades en stock',
        productosAgotados: 'Agotados',
        productosEnOferta: 'En oferta',
        valorAlmacen: 'Valor del almacén',
        precioMedio: 'Precio medio'
    };

    const pares = Object.entries(etiquetas).map(
        ([clave, etiqueta]) => {
            let valor = resumen[clave];

            if (
                clave === 'valorAlmacen' ||
                clave === 'precioMedio'
            ) {
                valor = formatearPrecio(valor);
            }

            return [etiqueta, valor];
        }
    );

    const cuerpo = document.querySelector(
        '#tabla-resumen tbody'
    );

    mostrarTablaPares(cuerpo, pares);
});

// EJERCICIO 12: AÑADIR UNA PLANTA

rellenarSelect($('alta-categoria'), CATEGORIAS);

$('btn-alta').addEventListener('click', () => {
    const nuevoId = Math.max(
        0, ...inventario.map(p => p.id)
    ) + 1;

    const datos = {
        id: nuevoId,
        nombre: $('alta-nombre').value.trim(),
        categoria: $('alta-categoria').value,
        precio: Number($('alta-precio').value),
        stock: Number($('alta-stock').value),
        enOferta: false
    };

    const errores = validarProducto(inventario, datos);
    const salida = $('salida-alta');

    if (errores.length > 0) {
        mostrarLista(salida, errores);
        marcarResultado(salida, false);
        return;
    }

    inventario = agregarProducto(inventario, datos);

    mostrarLista(salida, [
        'Alta correcta: ' + datos.nombre +
        ' con id ' + datos.id
    ]);

    marcarResultado(salida, true);

    const cuerpo = document.querySelector(
        '#tabla-productos tbody'
    );

    cuerpo.appendChild(crearFila(datos));
});

// ==================================================
// PARTE 2: MODIFICAR LA TABLA
// ==================================================

// EJERCICIO 13: PINTAR LA TABLA

pintarTabla(inventario);

// EJERCICIO 14: MARCAR LOS AGOTADOS

function marcarAgotados() {
    const agotados = productosAgotados(inventario);

    const filas = document.querySelectorAll(
        '#tabla-productos tbody tr'
    );

    filas.forEach(fila => {
        const id = fila.dataset.id;

        const estaAgotado = agotados.some(
            p => String(p.id) === id
        );

        fila.classList.toggle('agotado', estaAgotado);
    });
}

$('btn-marcar-agotados').addEventListener(
    'click', marcarAgotados
);

// EJERCICIO 15: INSIGNIAS DE OFERTA

$('btn-insignias').addEventListener('click', () => {
    const ofertas = productosEnOferta(inventario);

    ofertas.forEach(p => {
        ponerInsignia(p.id, true);
    });
});

// EJERCICIO 16: RETIRAR UNA PLANTA

$('btn-eliminar').addEventListener('click', () => {
    const id = $('id-eliminar').value;
    const producto = obtenerProductoPorId(inventario, id);

    if (producto === null) {
        mostrarMensaje(
            'No existe ninguna planta con id ' + id,
            false
        );

        return;
    }

    inventario = eliminarProducto(inventario, id);

    const fila = filaDe(id);

    if (fila !== null) {
        fila.remove();
    }

    mostrarMensaje('Planta retirada: ' + producto.nombre);
});

// EJERCICIO 17: VENDER Y REPONER

function modificarStock(operacion) {
    const id = $('id-stock').value;
    const cantidad = Number($('cantidad-stock').value);

    const producto = obtenerProductoPorId(inventario, id);

    if (producto === null) {
        mostrarMensaje(
            'No existe ninguna planta con id ' + id,
            false
        );

        return;
    }

    const nuevoInventario = operacion(
        inventario, id, cantidad
    );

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

    inventario = nuevoInventario;

    const actualizado = obtenerProductoPorId(
        inventario, id
    );

    const fila = filaDe(id);

    if (fila !== null) {
        const celda = fila.querySelector('.celda-stock');
        celda.textContent = actualizado.stock;
    }

    marcarAgotados();

    mostrarMensaje(
        actualizado.nombre + ': ahora hay ' +
        actualizado.stock + ' uds.'
    );
}

$('btn-vender').addEventListener('click', () => {
    modificarStock(venderProducto);
});

$('btn-reponer').addEventListener('click', () => {
    modificarStock(reponerStock);
});

// EJERCICIO 18: REBAJAS POR CATEGORÍA

rellenarSelect($('descuento-categoria'), CATEGORIAS);

$('btn-descuento').addEventListener('click', () => {
    const categoria = $('descuento-categoria').value;

    const porcentaje = Number(
        $('descuento-porcentaje').value
    );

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

    const nuevoInventario = aplicarDescuento(
        inventario, categoria, porcentaje
    );

    if (nuevoInventario === inventario) {
        mostrarMensaje(
            'El porcentaje debe estar entre 1 y 100',
            false
        );

        return;
    }

    inventario = nuevoInventario;

    inventario.forEach(p => {
        if (p.categoria === categoria) {
            const fila = filaDe(p.id);

            if (fila !== null) {
                const celda = fila.querySelector(
                    '.celda-precio'
                );

                celda.textContent = formatearPrecio(p.precio);
                celda.classList.add('rebajado');
            }
        }
    });

    mostrarMensaje(
        'Descuento del ' + porcentaje +
        '% aplicado a ' + categoria
    );
});

// EJERCICIO 19: PONER O QUITAR OFERTA

$('btn-oferta').addEventListener('click', () => {
    const id = $('id-oferta').value;
    const producto = obtenerProductoPorId(inventario, id);

    if (producto === null) {
        mostrarMensaje(
            'No existe ninguna planta con id ' + id,
            false
        );

        return;
    }

    const nuevaOferta = !producto.enOferta;

    inventario = cambiarOferta(
        inventario, id, nuevaOferta
    );

    ponerInsignia(id, nuevaOferta);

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

// EJERCICIO 20: ORDENAR LA TABLA

$('btn-ordenar-tabla').addEventListener('click', () => {
    const campo = $('orden-campo').value;
    const descendente = $('orden-descendente').checked;

    const direccion = descendente ? 'desc' : 'asc';

    const ordenados = ordenarProductos(
        inventario, campo, direccion
    );

    const cuerpo = document.querySelector(
        '#tabla-productos tbody'
    );

    ordenados.forEach(p => {
        const fila = filaDe(p.id);

        if (fila !== null) {
            cuerpo.append(fila);
        }
    });

    mostrarMensaje('Tabla ordenada por ' + campo);
});

// EJERCICIO 21: DESTACAR EL MÁS CARO

$('btn-mas-caro').addEventListener('click', () => {
    const filas = document.querySelectorAll(
        '#tabla-productos tbody tr'
    );

    filas.forEach(fila => {
        fila.style.backgroundColor = '';
        fila.style.fontWeight = '';
    });

    const caro = productoMasCaro(inventario);

    if (caro === null) {
        mostrarMensaje('No hay plantas', false);
        return;
    }

    const fila = filaDe(caro.id);

    if (fila !== null) {
        fila.style.backgroundColor = '#fff3c4';
        fila.style.fontWeight = 'bold';
    }

    mostrarMensaje(
        'La planta más cara es ' + caro.nombre +
        ' · ' + formatearPrecio(caro.precio)
    );
});

// EJERCICIO 22: RESTAURAR

$('btn-restaurar').addEventListener('click', () => {
    inventario = productos;

    pintarTabla(inventario);

    mostrarMensaje(
        'Inventario restaurado con las plantas originales'
    );
});