// Servicio de operaciones para el inventario de plantas.
import { CATEGORIAS } from './plantas.js';

const esId = (planta, id) => String(planta.id) === String(id);

// 1. Calcular el valor total del almacén.
export const calcularValorAlmacen = (plantas) =>
    plantas.reduce((total, planta) => total + planta.precio * planta.stock, 0);

// 2. Calcular el precio medio.
export const calcularPrecioMedio = (plantas) =>
    plantas.length
        ? plantas.reduce((total, planta) => total + planta.precio, 0) / plantas.length
        : 0;

// 3. Obtener la planta más cara.
export const obtenerProductoMasCaro = (plantas) =>
    plantas.length
        ? plantas.reduce((mayor, planta) => planta.precio > mayor.precio ? planta : mayor)
        : null;

// 4. Contar plantas por categoría.
export const contarPorCategoria = (plantas) =>
    Object.fromEntries(CATEGORIAS.map(categoria => [
        categoria,
        plantas.filter(planta => planta.categoria === categoria).length
    ]));

// 5. Obtener plantas sin stock.
export const productosAgotados = (plantas) =>
    plantas.filter(planta => planta.stock === 0);

// 6. Obtener plantas en oferta.
export const productosEnOferta = (plantas) =>
    plantas.filter(planta => planta.enOferta);

// 7. Buscar una planta por identificador.
export const obtenerProductoPorId = (plantas, id) =>
    plantas.find(planta => esId(planta, id)) ?? null;

// 8. Buscar por nombre.
export const buscarPorNombre = (plantas, texto) =>
    plantas.filter(planta =>
        planta.nombre.toLocaleLowerCase('es').includes(String(texto).toLocaleLowerCase('es'))
    );

// 9. Filtrar por categoría.
export const filtrarPorCategoria = (plantas, categoria) =>
    categoria === 'Todas' || categoria === 'todas'
        ? plantas
        : plantas.filter(planta => planta.categoria === categoria);

// 10. Ordenar por nombre, precio o stock.
export const ordenarProductos = (plantas, campo, direccion = 'asc') => {
    const factor = direccion === 'desc' ? -1 : 1;

    return [...plantas].sort((a, b) => {
        let comparacion = 0;

        if (campo === 'nombre') {
            comparacion = a.nombre.localeCompare(b.nombre, 'es');
        } else if (campo === 'precio' || campo === 'stock') {
            comparacion = a[campo] - b[campo];
        }

        return comparacion * factor;
    });
};

// 11. Resumen general del inventario.
export const obtenerResumenTienda = (plantas) => ({
    totalProductos: plantas.length,
    unidadesTotales: plantas.reduce((total, planta) => total + planta.stock, 0),
    productosAgotados: productosAgotados(plantas).length,
    productosEnOferta: productosEnOferta(plantas).length,
    valorAlmacen: calcularValorAlmacen(plantas),
    precioMedio: calcularPrecioMedio(plantas)
});

// 12. Validar los datos de una nueva planta.
export const validarProducto = (plantas, datos) => {
    const errores = [];

    if (!datos.nombre || !datos.nombre.trim()) {
        errores.push('El nombre es obligatorio');
    }

    if (!CATEGORIAS.includes(datos.categoria)) {
        errores.push('Selecciona una categoría válida');
    }

    if (!Number.isFinite(datos.precio) || datos.precio <= 0) {
        errores.push('El precio debe ser mayor que cero');
    }

    if (!Number.isInteger(datos.stock) || datos.stock < 0) {
        errores.push('El stock debe ser un número entero igual o superior a cero');
    }

    if (plantas.some(planta => planta.id === datos.id)) {
        errores.push('Ya existe una planta con ese id');
    }

    return errores;
};

// 13. Añadir una planta.
export const agregarProducto = (plantas, datos) =>
    [...plantas, { ...datos }];

// 14. Eliminar una planta.
export const eliminarProducto = (plantas, id) =>
    plantas.filter(planta => !esId(planta, id));

// 15. Vender unidades.
export const venderStock = (plantas, id, cantidad) => {
    const planta = plantas.find(item => esId(item, id));

    if (!planta || !Number.isInteger(cantidad) || cantidad <= 0 || planta.stock < cantidad) {
        return plantas;
    }

    return plantas.map(item =>
        esId(item, id)
            ? { ...item, stock: item.stock - cantidad }
            : item
    );
};

// 16. Reponer unidades.
export const reponerStock = (plantas, id, cantidad) => {
    const planta = plantas.find(item => esId(item, id));

    if (!planta || !Number.isInteger(cantidad) || cantidad <= 0) {
        return plantas;
    }

    return plantas.map(item =>
        esId(item, id)
            ? { ...item, stock: item.stock + cantidad }
            : item
    );
};

// 17. Aplicar un descuento a una categoría.
export const aplicarDescuento = (plantas, categoria, porcentaje) => {
    if (!Number.isFinite(porcentaje) || porcentaje <= 0 || porcentaje > 100) {
        return plantas;
    }

    return plantas.map(planta =>
        planta.categoria === categoria
            ? {
                ...planta,
                precio: Number((planta.precio * (1 - porcentaje / 100)).toFixed(2))
            }
            : planta
    );
};

// 18. Cambiar el estado de oferta.
export const cambiarOferta = (plantas, id, nuevaOferta) =>
    plantas.map(planta =>
        esId(planta, id)
            ? { ...planta, enOferta: nuevaOferta === undefined ? !planta.enOferta : Boolean(nuevaOferta) }
            : planta
    );