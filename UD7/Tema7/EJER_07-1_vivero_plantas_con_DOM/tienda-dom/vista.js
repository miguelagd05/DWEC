// ==================================================
// FUNCIONES PARA MOSTRAR DATOS EN EL HTML
// ==================================================

// Formatear cantidades como euros.
export function formatearPrecio(cantidad) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR'
    }).format(cantidad);
}

// Mostrar una lista de textos.
export function mostrarLista(elemento, textos, mensajeVacio = 'No se han encontrado plantas') {
    elemento.replaceChildren();

    if (textos.length === 0) {
        const li = document.createElement('li');
        li.textContent = mensajeVacio;
        elemento.appendChild(li);
        return;
    }

    textos.forEach(texto => {
        const li = document.createElement('li');
        li.textContent = texto;
        elemento.appendChild(li);
    });
}

// Mostrar parejas de etiqueta y valor en un dl.
export function mostrarPares(elemento, pares) {
    elemento.replaceChildren();

    pares.forEach(([etiqueta, valor]) => {
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');

        dt.textContent = etiqueta;
        dd.textContent = valor;

        elemento.append(dt, dd);
    });
}

// Mostrar parejas en una tabla.
export function mostrarTablaPares(cuerpo, pares) {
    cuerpo.replaceChildren();

    pares.forEach(([etiqueta, valor]) => {
        const fila = document.createElement('tr');
        const celdaEtiqueta = document.createElement('td');
        const celdaValor = document.createElement('td');

        celdaEtiqueta.textContent = etiqueta;
        celdaValor.textContent = valor;

        fila.append(celdaEtiqueta, celdaValor);
        cuerpo.appendChild(fila);
    });
}

// Rellenar un elemento select con opciones.
export function rellenarSelect(select, opciones) {
    select.replaceChildren();

    opciones.forEach(opcion => {
        const option = document.createElement('option');

        option.value = opcion;
        option.textContent = opcion === 'todas'
            ? 'Todas las categorías'
            : opcion;

        select.appendChild(option);
    });
}

// Marcar un resultado como correcto o incorrecto.
export function marcarResultado(elemento, correcto) {
    elemento.classList.toggle('valido', correcto);
    elemento.classList.toggle('invalido', !correcto);
}

// Crear una fila de la tabla para una planta.
export function crearFila(planta) {
    const fila = document.createElement('tr');

    fila.dataset.id = planta.id;

    const celdaId = document.createElement('td');
    const celdaNombre = document.createElement('td');
    const celdaCategoria = document.createElement('td');
    const celdaPrecio = document.createElement('td');
    const celdaStock = document.createElement('td');

    celdaId.textContent = planta.id;
    celdaNombre.textContent = planta.nombre;
    celdaCategoria.textContent = planta.categoria;
    celdaPrecio.textContent = formatearPrecio(planta.precio);
    celdaStock.textContent = planta.stock;

    celdaPrecio.classList.add('celda-precio');
    celdaStock.classList.add('celda-stock');

    fila.append(
        celdaId,
        celdaNombre,
        celdaCategoria,
        celdaPrecio,
        celdaStock
    );

    return fila;
}

// Pintar toda la tabla del inventario.
export function pintarTabla(inventario) {
    const cuerpo = document.querySelector(
        '#tabla-productos tbody'
    );

    cuerpo.replaceChildren();

    inventario.forEach(planta => {
        cuerpo.appendChild(crearFila(planta));
    });
}

// Buscar una fila por su identificador.
export function filaDe(id) {
    return document.querySelector(
        `#tabla-productos tbody tr[data-id="${id}"]`
    );
}

// Añadir o quitar la insignia de oferta.
export function ponerInsignia(id, mostrar) {
    const fila = filaDe(id);

    if (fila === null) {
        return;
    }

    const celdaNombre = fila.children[1];

    const insigniaExistente = celdaNombre.querySelector('.insignia');

    if (mostrar) {
        if (insigniaExistente === null) {
            const insignia = document.createElement('span');

            insignia.className = 'insignia';
            insignia.textContent = 'Oferta';

            celdaNombre.appendChild(insignia);
        }
    } else if (insigniaExistente !== null) {
        insigniaExistente.remove();
    }
}

// Mostrar mensajes debajo de la tabla.
export function mostrarMensaje(texto, correcto = true) {
    const mensaje = document.getElementById('mensaje-tabla');

    mensaje.textContent = texto;
    mensaje.classList.toggle('valido', correcto);
    mensaje.classList.toggle('invalido', !correcto);
}