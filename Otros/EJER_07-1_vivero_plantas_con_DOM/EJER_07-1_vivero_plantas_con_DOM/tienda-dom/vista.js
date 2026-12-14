
// Mostrar un mensaje
export const mostrarMensaje = (elemento, mensaje) => {
    elemento.textContent = mensaje;
};

// Mostrar una lista
export const mostrarLista = (elemento, elementos) => {
    elemento.innerHTML = "";

    elementos.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        elemento.appendChild(li);
    });
};

// Mostrar un objeto con sus propiedades
export const mostrarDatos = (elemento, datos) => {
    elemento.innerHTML = "";

    Object.entries(datos).forEach(([clave, valor]) => {
        const li = document.createElement("li");
        li.textContent = `${clave}: ${valor}`;
        elemento.appendChild(li);
    });
};

// Rellenar un select
export const rellenarSelect = (select, opciones) => {
    select.innerHTML = "";

    opciones.forEach(opcion => {
        const option = document.createElement("option");
        option.value = opcion;
        option.textContent = opcion;
        select.appendChild(option);
    });
};

// Crear una fila de la tabla
export const crearFila = (planta) => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
        <td>${planta.id}</td>
        <td>${planta.nombre}</td>
        <td>${planta.categoria}</td>
        <td>${planta.precio.toFixed(2)} €</td>
        <td>${planta.stock}</td>
        <td>${planta.oferta ? "Sí" : "No"}</td>
        <td>
            <button data-accion="eliminar" data-id="${planta.id}">
                Eliminar
            </button>
            <button data-accion="oferta" data-id="${planta.id}">
                Cambiar oferta
            </button>
        </td>
    `;

    return fila;
};

// Pintar la tabla completa
export const pintarTabla = (cuerpoTabla, plantas) => {
    cuerpoTabla.innerHTML = "";

    plantas.forEach(planta => {
        cuerpoTabla.appendChild(crearFila(planta));
    });
};

// Buscar una fila de la tabla
export const buscarFila = (cuerpoTabla, id) => {
    return cuerpoTabla.querySelector(`tr[data-id="${id}"]`);
};

// Crear una insignia
export const crearInsignia = (texto, clase = "") => {
    const span = document.createElement("span");
    span.textContent = texto;
    span.className = clase;
    return span;
};

// Mostrar errores
export const pintarErrores = (elemento, errores) => {
    elemento.innerHTML = "";

    errores.forEach(error => {
        const li = document.createElement("li");
        li.textContent = error;
        elemento.appendChild(li);
    });
};
