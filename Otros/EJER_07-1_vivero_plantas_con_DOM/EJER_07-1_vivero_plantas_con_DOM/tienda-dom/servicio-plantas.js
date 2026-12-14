
// 1. Agregar una planta
export const agregarPlanta = (plantas, nuevaPlanta) => {
    return [...plantas, nuevaPlanta];
};

// 2. Actualizar una planta
export const actualizarPlanta = (plantas, id, datosNuevos) => {
    return plantas.map(planta =>
        planta.id === id
            ? { ...planta, ...datosNuevos }
            : planta
    );
};

// 3. Eliminar una planta
export const eliminarPlanta = (plantas, id) => {
    return plantas.filter(planta => planta.id !== id);
};

// 4. Reponer stock
export const reponerStock = (plantas, id, cantidad) => {
    return plantas.map(planta =>
        planta.id === id
            ? { ...planta, stock: planta.stock + cantidad }
            : planta
    );
};

// 5. Vender una planta
export const venderPlanta = (plantas, id, cantidad) => {
    return plantas.map(planta =>
        planta.id === id && planta.stock >= cantidad
            ? { ...planta, stock: planta.stock - cantidad }
            : planta
    );
};

// 6. Cambiar oferta
export const cambiarOferta = (plantas, id) => {
    return plantas.map(planta =>
        planta.id === id
            ? { ...planta, oferta: !planta.oferta }
            : planta
    );
};

// 7. Aplicar descuento a una categoría
export const aplicarDescuento = (plantas, categoria, porcentaje) => {
    return plantas.map(planta =>
        planta.categoria === categoria
            ? {
                ...planta,
                precio: planta.precio * (1 - porcentaje / 100)
            }
            : planta
    );
};

// 8. Buscar por nombre
export const buscarPorNombre = (plantas, nombre) => {
    return plantas.filter(planta =>
        planta.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
};

// 9. Filtrar por categoría
export const filtrarPorCategoria = (plantas, categoria) => {
    if (categoria === "Todas") return plantas;

    return plantas.filter(planta =>
        planta.categoria === categoria
    );
};

// 10. Filtrar ofertas
export const filtrarPorOferta = (plantas) => {
    return plantas.filter(planta => planta.oferta);
};

// 11. Filtrar plantas agotadas
export const filtrarAgotadas = (plantas) => {
    return plantas.filter(planta => planta.stock === 0);
};

// 12. Ordenar plantas
export const ordenarPlantas = (plantas, criterio) => {
    return [...plantas].sort((a, b) => {
        if (criterio === "precio") {
            return a.precio - b.precio;
        }

        if (criterio === "nombre") {
            return a.nombre.localeCompare(b.nombre);
        }

        if (criterio === "stock") {
            return a.stock - b.stock;
        }

        return 0;
    });
};

// 13. Contar plantas por categoría
export const contarPorCategoria = (plantas, categoria) => {
    return plantas.filter(planta =>
        planta.categoria === categoria
    ).length;
};

// 14. Calcular valor del almacén
export const calcularValorAlmacen = (plantas) => {
    return plantas.reduce(
        (total, planta) => total + planta.precio * planta.stock,
        0
    );
};

// 15. Buscar planta más cara
export const buscarPlantaMasCara = (plantas) => {
    if (plantas.length === 0) return null;

    return plantas.reduce((mayor, planta) =>
        planta.precio > mayor.precio ? planta : mayor
    );
};

// 16. Generar resumen
export const generarResumen = (plantas) => {
    return {
        totalPlantas: plantas.length,
        valorAlmacen: calcularValorAlmacen(plantas),
        agotadas: filtrarAgotadas(plantas).length,
        ofertas: filtrarPorOferta(plantas).length
    };
};

// 17. Validar planta
export const validarPlanta = (planta) => {
    const errores = [];

    if (!planta.nombre.trim()) {
        errores.push("El nombre es obligatorio");
    }

    if (!planta.categoria) {
        errores.push("Selecciona una categoría");
    }

    if (planta.precio <= 0 || !Number.isFinite(planta.precio)) {
        errores.push("El precio debe ser mayor que cero");
    }

    if (planta.stock < 0 || !Number.isInteger(planta.stock)) {
        errores.push("El stock debe ser un número entero igual o superior a cero");
    }

    return errores;
};

// 18. Buscar plantas
export const buscarProductos = (plantas, texto) => {
    return buscarPorNombre(plantas, texto);
};

// 19. Filtrar por oferta o categoría se puede combinar
export const filtrarPlantas = (plantas, categoria, soloOfertas) => {
    let resultado = filtrarPorCategoria(plantas, categoria);

    if (soloOfertas) {
        resultado = resultado.filter(planta => planta.oferta);
    }

    return resultado;
};

// 20. Obtener una planta por su identificador
export const obtenerPlanta = (plantas, id) => {
    return plantas.find(planta => planta.id === id);
};
