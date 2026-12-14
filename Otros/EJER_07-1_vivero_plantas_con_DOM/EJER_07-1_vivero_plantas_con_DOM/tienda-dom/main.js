
import { plantas as datosIniciales } from "./plantas.js";
import * as servicios from "./servicio-plantas.js";
import * as vistas from "./vista.js";

// Copia del inventario inicial
let inventario = [...datosIniciales];

// ELEMENTOS DEL DOM
const resultado = document.querySelector("#resultado");
const lista = document.querySelector("#lista");
const tabla = document.querySelector("#tabla-plantas");
const buscador = document.querySelector("#buscador");
const filtroCategoria = document.querySelector("#filtro-categoria");
const orden = document.querySelector("#orden");
const formulario = document.querySelector("#formulario");
const listaErrores = document.querySelector("#errores");

// PINTAR TABLA
const actualizarTabla = (plantas = inventario) => {
    vistas.pintarTabla(tabla, plantas);
};

// EJERCICIO 1. Calcular el valor del almacén
document.querySelector("#btn-valor").addEventListener("click", () => {
    const valor = servicios.calcularValorAlmacen(inventario);

    vistas.mostrarMensaje(
        resultado,
        `Valor del almacén: ${valor.toFixed(2)} €`
    );
});

// EJERCICIO 2. Calcular el precio medio
document.querySelector("#btn-media").addEventListener("click", () => {
    const media = inventario.length
        ? inventario.reduce((total, planta) => total + planta.precio, 0) / inventario.length
        : 0;

    vistas.mostrarMensaje(
        resultado,
        `Precio medio: ${media.toFixed(2)} €`
    );
});

// EJERCICIO 3. Buscar la planta más cara
document.querySelector("#btn-cara").addEventListener("click", () => {
    const planta = servicios.buscarPlantaMasCara(inventario);

    vistas.mostrarMensaje(
        resultado,
        planta
            ? `Planta más cara: ${planta.nombre} (${planta.precio} €)`
            : "No hay plantas"
    );
});

// EJERCICIO 4. Contar plantas de una categoría
document.querySelector("#btn-contar").addEventListener("click", () => {
    const categoria = document.querySelector("#categoria-contar").value;
    const cantidad = servicios.contarPorCategoria(inventario, categoria);

    vistas.mostrarMensaje(
        resultado,
        `Hay ${cantidad} plantas de la categoría ${categoria}`
    );
});

// EJERCICIO 5. Mostrar plantas agotadas
document.querySelector("#btn-agotadas").addEventListener("click", () => {
    const agotadas = servicios.filtrarAgotadas(inventario);

    vistas.mostrarLista(
        lista,
        agotadas.map(planta => `${planta.nombre} - Sin stock`)
    );
});

// EJERCICIO 6. Mostrar plantas en oferta
document.querySelector("#btn-ofertas").addEventListener("click", () => {
    const ofertas = servicios.filtrarPorOferta(inventario);

    vistas.mostrarLista(
        lista,
        ofertas.map(planta => `${planta.nombre} - ${planta.precio} €`)
    );
});

// EJERCICIO 7. Mostrar la ficha de una planta
document.querySelector("#btn-ficha").addEventListener("click", () => {
    const id = Number(document.querySelector("#id-ficha").value);
    const planta = servicios.obtenerPlanta(inventario, id);

    if (planta) {
        vistas.mostrarDatos(resultado, planta);
    } else {
        vistas.mostrarMensaje(resultado, "Planta no encontrada");
    }
});

// EJERCICIO 8. Buscar plantas por nombre
buscador.addEventListener("input", () => {
    const texto = buscador.value;

    const encontradas = servicios.buscarProductos(inventario, texto);

    actualizarTabla(encontradas);
});

// EJERCICIO 9. Filtrar por categoría
filtroCategoria.addEventListener("change", () => {
    const categoria = filtroCategoria.value;

    const filtradas = servicios.filtrarPorCategoria(
        inventario,
        categoria
    );

    actualizarTabla(filtradas);
});

// EJERCICIO 10. Ordenar plantas
orden.addEventListener("change", () => {
    const criterio = orden.value;

    const ordenadas = servicios.ordenarPlantas(
        inventario,
        criterio
    );

    actualizarTabla(ordenadas);
});

// EJERCICIO 11. Generar resumen
document.querySelector("#btn-resumen").addEventListener("click", () => {
    const resumen = servicios.generarResumen(inventario);

    vistas.mostrarDatos(resultado, resumen);
});

// EJERCICIO 12. Agregar una planta
formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    const nuevaPlanta = {
        id: Math.max(0, ...inventario.map(planta => planta.id)) + 1,
        nombre: document.querySelector("#nombre").value,
        categoria: document.querySelector("#categoria").value,
        precio: Number(document.querySelector("#precio").value),
        stock: Number(document.querySelector("#stock").value),
        oferta: document.querySelector("#oferta").checked
    };

    const errores = servicios.validarPlanta(nuevaPlanta);

    if (errores.length > 0) {
        vistas.pintarErrores(listaErrores, errores);
        return;
    }

    inventario = servicios.agregarPlanta(inventario, nuevaPlanta);

    vistas.pintarErrores(listaErrores, []);
    formulario.reset();
    actualizarTabla();

    vistas.mostrarMensaje(resultado, "Planta añadida correctamente");
});

// EJERCICIO 13. Pintar todas las plantas en la tabla
document.querySelector("#btn-pintar").addEventListener("click", () => {
    actualizarTabla();
});

// EJERCICIO 14. Marcar plantas agotadas
document.querySelector("#btn-marcar").addEventListener("click", () => {
    const filas = tabla.querySelectorAll("tr");

    filas.forEach(fila => {
        const stock = Number(fila.children[4].textContent);

        fila.classList.toggle("agotada", stock === 0);
    });
});

// EJERCICIO 15. Mostrar insignias de oferta
document.querySelector("#btn-insignias").addEventListener("click", () => {
    const ofertas = servicios.filtrarPorOferta(inventario);

    vistas.mostrarLista(
        lista,
        ofertas.map(planta => `OFERTA: ${planta.nombre}`)
    );
});

// EJERCICIO 16. Eliminar plantas mediante delegación de eventos
tabla.addEventListener("click", (event) => {
    const boton = event.target.closest("button");

    if (!boton) return;

    const id = Number(boton.dataset.id);
    const accion = boton.dataset.accion;

    if (accion === "eliminar") {
        inventario = servicios.eliminarPlanta(inventario, id);
        actualizarTabla();
    }

    // EJERCICIO 19. Cambiar el estado de oferta
    if (accion === "oferta") {
        inventario = servicios.cambiarOferta(inventario, id);
        actualizarTabla();
    }
});

// EJERCICIO 17. Vender o reponer plantas
document.querySelector("#btn-vender").addEventListener("click", () => {
    const id = Number(document.querySelector("#id-stock").value);
    const cantidad = Number(document.querySelector("#cantidad").value);

    if (cantidad <= 0 || !Number.isInteger(cantidad)) {
        vistas.mostrarMensaje(resultado, "Introduce una cantidad válida");
        return;
    }

    const planta = servicios.obtenerPlanta(inventario, id);

    if (!planta) {
        vistas.mostrarMensaje(resultado, "Planta no encontrada");
        return;
    }

    if (planta.stock < cantidad) {
        vistas.mostrarMensaje(resultado, "No hay suficiente stock");
        return;
    }

    inventario = servicios.venderPlanta(inventario, id, cantidad);

    actualizarTabla();
    vistas.mostrarMensaje(resultado, "Venta realizada");
});

document.querySelector("#btn-reponer").addEventListener("click", () => {
    const id = Number(document.querySelector("#id-stock").value);
    const cantidad = Number(document.querySelector("#cantidad").value);

    if (cantidad <= 0 || !Number.isInteger(cantidad)) {
        vistas.mostrarMensaje(resultado, "Introduce una cantidad válida");
        return;
    }

    if (!servicios.obtenerPlanta(inventario, id)) {
        vistas.mostrarMensaje(resultado, "Planta no encontrada");
        return;
    }

    inventario = servicios.reponerStock(inventario, id, cantidad);

    actualizarTabla();
    vistas.mostrarMensaje(resultado, "Stock actualizado");
});

// EJERCICIO 18. Aplicar descuento a una categoría
document.querySelector("#btn-descuento").addEventListener("click", () => {
    const categoria = document.querySelector("#categoria-descuento").value;
    const porcentaje = Number(document.querySelector("#porcentaje").value);

    if (porcentaje < 0 || porcentaje > 100) {
        vistas.mostrarMensaje(resultado, "Descuento no válido");
        return;
    }

    inventario = servicios.aplicarDescuento(
        inventario,
        categoria,
        porcentaje
    );

    actualizarTabla();
    vistas.mostrarMensaje(resultado, "Descuento aplicado");
});

// EJERCICIO 20. Ordenar la tabla por nombre
document.querySelector("#btn-ordenar-tabla").addEventListener("click", () => {
    const ordenadas = servicios.ordenarPlantas(inventario, "nombre");

    actualizarTabla(ordenadas);
});

// EJERCICIO 21. Destacar la planta más cara
document.querySelector("#btn-destacar").addEventListener("click", () => {
    const masCara = servicios.buscarPlantaMasCara(inventario);

    tabla.querySelectorAll("tr").forEach(fila => {
        fila.classList.remove("destacada");

        if (masCara && Number(fila.children[0].textContent) === masCara.id) {
            fila.classList.add("destacada");
        }
    });
});

// EJERCICIO 22. Restaurar los datos iniciales
document.querySelector("#btn-restaurar").addEventListener("click", () => {
    inventario = [...datosIniciales];

    buscador.value = "";
    filtroCategoria.value = "Todas";
    orden.value = "";

    vistas.mostrarMensaje(resultado, "Inventario restaurado");
    actualizarTabla();
});

// Mostrar los datos al cargar la página
actualizarTabla();
