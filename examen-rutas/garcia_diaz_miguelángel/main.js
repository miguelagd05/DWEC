// main.js
// Prueba aquí tus funciones, de una en una, con console.log.
// Ejecutar: node main.js

import { rutas } from './rutas.js';
import { filtrarPorDificultad, obtenerRutaPorId, eliminarRuta, buscarRutas, filtrarPorDistancia, actualizarRuta, kilometrosRealizados } from './servicio-rutas.js';

// Ej 1: Obtener Ruta Por Id
// Espero: la ruta «Río Borosa»
//console.log(obtenerRutaPorId(rutas, 9));

// Ej 3: Eliminar Ruta

//console.log(eliminarRuta(rutas,14))

// Ej 4: Actualizar Ruta

// console.log(actualizarRuta(rutas, 2 , {horas: 8.5}))

//Ej 6: Buscar rutas

//console.log(buscarRutas(rutas, 'Asturias'))

// Ej 7: Filtrar por dificultad
//En este caso, si ponemos todas saldrán todas las rutas de todas las dificultades
//console.log(filtrarPorDificultad(rutas,"todas"))


// Ej 8: Filtrar por Distancia

//console.log(filtrarPorDistancia(rutas,3.5,15))

// Ej 12: Kilometros Realizados

console.log(kilometrosRealizados(rutas))