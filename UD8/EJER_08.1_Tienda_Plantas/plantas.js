
// plantas.js
// Datos de la tienda de plantas. NO modificar este archivo.
// Están congelados con Object.freeze: si alguna función intenta
// modificarlos, Node lanzará un TypeError.

export const CATEGORIAS = [
  'Interior',
  'Exterior',
  'Suculentas',
  'Aromáticas'
];

export const productos = Object.freeze(
  [
    {
      id: 1,
      nombre: 'Monstera deliciosa',
      categoria: 'Interior',
      precio: 24.9,
      stock: 12,
      enOferta: false
    },
    {
      id: 2,
      nombre: 'Lavanda',
      categoria: 'Aromáticas',
      precio: 8.5,
      stock: 0,
      enOferta: true
    },
    {
      id: 3,
      nombre: 'Ficus lyrata',
      categoria: 'Interior',
      precio: 35,
      stock: 4,
      enOferta: false
    },
    {
      id: 4,
      nombre: 'Cactus pequeño',
      categoria: 'Suculentas',
      precio: 6.99,
      stock: 20,
      enOferta: true
    },
    {
      id: 5,
      nombre: 'Geranio',
      categoria: 'Exterior',
      precio: 12,
      stock: 0,
      enOferta: false
    },
    {
      id: 6,
      nombre: 'Romero',
      categoria: 'Aromáticas',
      precio: 5.5,
      stock: 15,
      enOferta: false
    },
    {
      id: 7,
      nombre: 'Aloe vera',
      categoria: 'Suculentas',
      precio: 9.9,
      stock: 9,
      enOferta: true
    },
    {
      id: 8,
      nombre: 'Hortensia',
      categoria: 'Exterior',
      precio: 18,
      stock: 7,
      enOferta: false
    }
  ].map((planta) => Object.freeze(planta))
);
