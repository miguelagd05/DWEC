
/* =====================================================
   1. IMPORTACIONES
   Importamos los datos, las funciones del servicio
   y las funciones de la vista.
===================================================== */

import { CATEGORIAS, productos } from './plantas.js';

import {
    agregarProducto,
    eliminarProducto,
    cambiarOferta,
    buscarPorNombre,
    filtrarPorCategoria,
    ordenarProductos,
    calcularValorAlmacen,
    validarProducto
} from './servicio-plantas.js';

import * as vista from './vista.js';


/* =====================================================
   2. SELECCIONAR ELEMENTOS DEL DOM
   Guardamos en constantes los elementos HTML que
   vamos a necesitar para trabajar.
===================================================== */

const formulario = document.querySelector('#formulario');

const campoNombre = document.querySelector('#nombre');
const campoCategoria = document.querySelector('#categoria');
const campoPrecio = document.querySelector('#precio');
const campoStock = document.querySelector('#stock');
const campoOferta = document.querySelector('#oferta');

const listaErrores = document.querySelector('#errores');

const buscador = document.querySelector('#buscador');
const filtroCategoria = document.querySelector('#filtro-categoria');
const orden = document.querySelector('#orden');

const resumen = document.querySelector('#resumen');
const cuerpoTabla = document.querySelector('#tabla-productos');


/* =====================================================
   3. VARIABLE DEL INVENTARIO
   Creamos una variable que guarda las plantas.
   No modificamos el array original.
===================================================== */

let inventario = productos;


/* =====================================================
   4. FUNCIÓN actualizarVista()
   Se encarga de buscar, filtrar, ordenar y pintar
   las plantas.
===================================================== */

function actualizarVista() {

    // 1. Buscar plantas por el texto introducido.
    let lista = buscarPorNombre(
        inventario,
        buscador.value
    );

    // 2. Filtrar las plantas por categoría.
    lista = filtrarPorCategoria(
        lista,
        filtroCategoria.value
    );

    // 3. Ordenar las plantas según el selector.
    lista = ordenarProductos(
        lista,
        orden.value
    );

    // 4. Pintar la tabla con las plantas obtenidas.
    vista.pintarTabla(lista, cuerpoTabla);

    // 5. Calcular el valor total del inventario.
    const valor = calcularValorAlmacen(inventario);

    // 6. Pintar el resumen.
    vista.pintarResumen(
        lista.length,
        inventario.length,
        valor,
        resumen
    );
}


/* =====================================================
   5. RELLENAR LOS SELECTORES
   Introducimos las categorías en los desplegables.
===================================================== */

vista.rellenarSelect(campoCategoria, CATEGORIAS);

vista.rellenarSelect(filtroCategoria, CATEGORIAS);


/* =====================================================
   6. EVENTO DEL BUSCADOR
   Cada vez que escribimos o borramos texto,
   actualizamos la vista.
===================================================== */

buscador.addEventListener('input', () => {

    actualizarVista();

});


/* =====================================================
   7. EVENTO DEL FILTRO POR CATEGORÍA
   Cuando cambia la categoría seleccionada,
   actualizamos la vista.
===================================================== */

filtroCategoria.addEventListener('change', () => {

    actualizarVista();

});


/* =====================================================
   8. EVENTO DE ORDENACIÓN
   Cuando cambia el criterio de orden,
   volvemos a pintar las plantas.
===================================================== */

orden.addEventListener('change', () => {

    actualizarVista();

});


/* =====================================================
   9. EVENTO DE LA TABLA: DELEGACIÓN DE EVENTOS

   Añadimos un único evento click al cuerpo de la tabla.

   A) Eliminar una planta.
   B) Cambiar el estado de oferta.
===================================================== */

cuerpoTabla.addEventListener('click', (evento) => {

    // Comprobamos si se ha pulsado un botón de acción.
    const boton = evento.target.closest('button[data-accion]');

    // Si no se ha pulsado ningún botón, salimos.
    if (!boton) return;

    // Obtenemos la acción y el identificador.
    const accion = boton.dataset.accion;
    const id = Number(boton.dataset.id);


    // ---------- A) ELIMINAR PLANTA ----------

    if (accion === 'borrar') {

        inventario = eliminarProducto(inventario, id);

        actualizarVista();

    }


    // ---------- B) CAMBIAR ESTADO DE OFERTA ----------

    if (accion === 'oferta') {

        // Buscamos la planta por su identificador.
        const planta = inventario.find(
            planta => planta.id === id
        );

        // Si existe, invertimos su estado de oferta.
        if (planta) {

            inventario = cambiarOferta(
                inventario,
                id,
                !planta.enOferta
            );

            // Actualizamos la vista.
            actualizarVista();

        }

    }

});


/* =====================================================
   10. EVENTO DEL FORMULARIO
   Evitamos que el formulario recargue la página.
===================================================== */

formulario.addEventListener('submit', (evento) => {

    evento.preventDefault();


    /* =================================================
       11. RECOGER LOS DATOS DEL FORMULARIO

       Creamos un objeto con los datos de la nueva planta.
    ================================================= */

    const nuevoId = inventario.length > 0
        ? Math.max(...inventario.map(planta => planta.id)) + 1
        : 1;

    const datos = {

        id: nuevoId,

        nombre: campoNombre.value.trim(),

        categoria: campoCategoria.value,

        precio: Number(campoPrecio.value),

        stock: Number(campoStock.value),

        enOferta: campoOferta.checked

    };


    /* =================================================
       12. VALIDAR LA PLANTA

       Comprobamos si los datos son correctos.
       Si hay errores, los mostramos y no continuamos.
    ================================================= */

    const errores = validarProducto(inventario, datos);

    vista.pintarErrores(errores, listaErrores);

    // Si hay errores, detenemos el proceso.
    if (errores.length > 0) return;


    /* =================================================
       13. AÑADIR LA PLANTA

       Si los datos son correctos:
       - Añadimos la planta.
       - Limpiamos el formulario.
       - Actualizamos la vista.
    ================================================= */

    inventario = agregarProducto(inventario, datos);

    // Limpiamos los campos del formulario.
    formulario.reset();

    // Limpiamos los posibles errores anteriores.
    vista.pintarErrores([], listaErrores);

    // Actualizamos la tabla y el resumen.
    actualizarVista();

});


/* =====================================================
   INICIALIZACIÓN
   Mostramos las plantas nada más cargar la página.
===================================================== */

actualizarVista();
