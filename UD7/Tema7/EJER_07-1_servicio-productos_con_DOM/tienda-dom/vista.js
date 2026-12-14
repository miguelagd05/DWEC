// =====================================================
// VISTA.JS
// Funciones encargadas de modificar el HTML.
// No realizan cálculos sobre los productos.
// =====================================================


// FORMATEAR PRECIOS
// PALABRAS CLAVE: moneda, euros, formato de precio,
// mostrar dos decimales.

export const formatearPrecio = (numero) =>
    numero.toLocaleString('es-ES', {
        style: 'currency',
        currency: 'EUR'
    });


// =====================================================
// EJERCICIO 4: CREAR ELEMENTOS
// =====================================================

// PALABRAS CLAVE: crear etiqueta, generar elemento,
// crear un li, td, span, option, párrafo...

export const crearElemento = (etiqueta, texto) => {

    // Crea una etiqueta HTML del tipo indicado.
    const elemento = document.createElement(etiqueta);

    // Introduce el texto dentro de la etiqueta.
    elemento.textContent = texto;

    // Devuelve el elemento, pero todavía no lo inserta.
    return elemento;
};

// Ejemplo:
// crearElemento('li', 'Monitor');
// Genera: <li>Monitor</li>


// =====================================================
// EJERCICIO 4 Y 5: MOSTRAR LISTAS
// =====================================================

// PALABRAS CLAVE: mostrar una lista, listar resultados,
// un elemento por producto, mostrar nombres,
// indicar si no hay resultados.

export const mostrarLista = (
    lista, textos, mensajeVacio = 'Sin resultados'
) => {

    // Elimina el contenido anterior de la lista.
    // Evita duplicar resultados al pulsar varias veces.
    lista.replaceChildren();

    // Comprueba si el array está vacío.
    if (textos.length === 0) {

        lista.appendChild(
            crearElemento('li', mensajeVacio)
        );

    } else {

        // Recorre todos los elementos del array.
        textos.forEach(texto => {

            // Crea un li por cada texto.
            const li = crearElemento('li', texto);

            // Inserta el li dentro del ul u ol.
            lista.appendChild(li);
        });
    }
};


// =====================================================
// EJERCICIO 7: MOSTRAR UNA FICHA
// =====================================================

// PALABRAS CLAVE: ficha, detalles, información,
// mostrar campos, pareja término/definición, dt y dd.

export const mostrarPares = (dl, pares) => {

    // Vacía la ficha anterior.
    dl.replaceChildren();

    // Cada pareja contiene dos valores.
    // Ejemplo: ['Nombre', 'Monitor']
    pares.forEach(([clave, valor]) => {

        // dt: nombre del campo.
        const dt = crearElemento('dt', clave);

        // dd: contenido del campo.
        const dd = crearElemento('dd', valor);

        dl.appendChild(dt);
        dl.appendChild(dd);
    });
};


// =====================================================
// EJERCICIO 9: RELLENAR UN SELECT
// =====================================================

// PALABRAS CLAVE: desplegable, opciones, selector,
// rellenar categorías, rellenar al cargar.

export const rellenarSelect = (select, valores) => {

    valores.forEach(valor => {

        // Crea una etiqueta option.
        const opcion = crearElemento('option', valor);

        // Valor que se obtiene al seleccionar la opción.
        opcion.value = valor;

        // Inserta la opción en el select.
        select.appendChild(opcion);
    });
};

// Ejemplo:
// rellenarSelect(select, ['Audio', 'Monitores']);


// =====================================================
// EJERCICIO 11: TABLA DE PAREJAS
// =====================================================

// PALABRAS CLAVE: resumen, tabla de propiedades,
// una fila por propiedad, dos celdas por fila,
// insertRow, insertCell.

export const mostrarTablaPares = (cuerpo, pares) => {

    // Vacía las filas anteriores del tbody.
    cuerpo.replaceChildren();

    pares.forEach(([clave, valor]) => {

        // insertRow crea e inserta una fila tr.
        const fila = cuerpo.insertRow();

        // insertCell crea e inserta una celda td.
        const celda1 = fila.insertCell();
        const celda2 = fila.insertCell();

        // Introduce el contenido de cada celda.
        celda1.textContent = clave;
        celda2.textContent = valor;
    });
};


// =====================================================
// EJERCICIO 12: MARCAR RESULTADOS
// =====================================================

// PALABRAS CLAVE: mensaje en rojo, mensaje en verde,
// validación, error, operación correcta,
// añadir o quitar clases según una condición.

export const marcarResultado = (elemento, esCorrecto) => {

    // toggle(clase, condicion):
    // true  -> añade la clase.
    // false -> elimina la clase.

    elemento.classList.toggle('valido', esCorrecto);

    elemento.classList.toggle('invalido', !esCorrecto);

    // ! invierte el valor booleano.
};


// =====================================================
// EJERCICIO 13: CREAR UNA FILA
// =====================================================

// PALABRAS CLAVE: crear fila, una fila por producto,
// generar columnas, guardar identificador, data-id.

export const crearFila = (producto) => {

    // Crea una fila de tabla.
    const fila = document.createElement('tr');

    // Guarda el identificador en un atributo data-id.
    fila.dataset.id = producto.id;

    // Equivale a <tr data-id="3"> si el id es 3.


    // PRIMERA COLUMNA: ID
    fila.appendChild(
        crearElemento('td', producto.id)
    );


    // SEGUNDA COLUMNA: NOMBRE
    const nombre = crearElemento('td', producto.nombre);

    // Añade una clase para localizar esta celda después.
    nombre.classList.add('celda-nombre');

    fila.appendChild(nombre);


    // TERCERA COLUMNA: CATEGORÍA
    fila.appendChild(
        crearElemento('td', producto.categoria)
    );


    // CUARTA COLUMNA: PRECIO
    const precio = crearElemento(
        'td', formatearPrecio(producto.precio)
    );

    precio.classList.add('celda-precio');

    fila.appendChild(precio);


    // QUINTA COLUMNA: STOCK
    const stock = crearElemento('td', producto.stock);

    stock.classList.add('celda-stock');

    fila.appendChild(stock);


    // Devuelve la fila completa.
    return fila;
};


// =====================================================
// EJERCICIO 13 Y 22: PINTAR UNA TABLA COMPLETA
// =====================================================

// PALABRAS CLAVE: pintar tabla, repintar,
// generar todas las filas, restaurar tabla,
// mostrar todos los productos.

export const pintarTabla = (productos) => {

    // Selecciona el tbody situado dentro de la tabla.
    const cuerpo = document.querySelector(
        '#tabla-productos tbody'
    );

    // Elimina todas las filas anteriores.
    cuerpo.replaceChildren();

    // Crea e inserta una fila por producto.
    productos.forEach(producto => {

        cuerpo.appendChild(crearFila(producto));
    });
};


// =====================================================
// EJERCICIO 16: LOCALIZAR UNA FILA
// =====================================================

// PALABRAS CLAVE: localizar fila por id,
// buscar una fila concreta, modificar un registro,
// seleccionar mediante un atributo data-id.

export const filaDe = (id) => {

    // Las comillas invertidas permiten introducir
    // variables dentro de un texto mediante ${}.

    return document.querySelector(
        `#tabla-productos tr[data-id="${id}"]`
    );

    // Si no encuentra la fila, devuelve null.
};

// Ejemplo:
// filaDe(3) busca la fila con data-id="3".


// =====================================================
// EJERCICIO 15 Y 19: PONER O QUITAR INSIGNIAS
// =====================================================

// PALABRAS CLAVE: insignia, distintivo, etiqueta,
// añadir al final, evitar duplicados,
// poner o quitar un elemento según una condición.

export const ponerInsignia = (id, enOferta) => {

    const fila = filaDe(id);

    // Si no existe la fila, termina la función.
    if (fila === null) {
        return;
    }

    // Busca la celda del nombre dentro de esa fila.
    const celda = fila.querySelector('.celda-nombre');

    // Comprueba si ya existe una insignia.
    const insignia = celda.querySelector('.insignia');


    // Si está en oferta y todavía no hay insignia...
    if (enOferta && insignia === null) {

        // Crea un span.
        const span = crearElemento('span', 'Oferta');

        // Añade la clase CSS.
        span.classList.add('insignia');

        // Inserta el span al final de la celda.
        celda.appendChild(span);

    } else if (!enOferta && insignia !== null) {

        // Si ya no está en oferta, elimina la insignia.
        insignia.remove();
    }
};


// =====================================================
// EJERCICIO 16 EN ADELANTE: MOSTRAR MENSAJES
// =====================================================

// PALABRAS CLAVE: mostrar aviso, informar al usuario,
// indicar éxito o error, mensaje rojo o verde.

export const mostrarMensaje = (
    texto, esCorrecto = true
) => {

    // Localiza el párrafo destinado a los mensajes.
    const mensaje = document.getElementById(
        'mensaje-tabla'
    );

    // Cambia su contenido.
    mensaje.textContent = texto;

    // Aplica las clases de éxito o error.
    marcarResultado(mensaje, esCorrecto);
};
