// main.js — TU PÁGINA (Parte C)
// Cada evento sigue tres pasos: 1) leer la página, 2) llamar al servicio, 3) pintar con la vista.

import { plantas } from './plantas.js';
import {
  agregarPlanta,
  eliminarPlanta,
  regarPlanta,
  obtenerPlantaPorId,
  buscarPlantas,
  filtrarPorTipo,
  plantasSedientas,
  ordenarPlantas,
  contarSedientas,
  contarPorTipo
} from './servicio-huerto.js';
import * as vista from './vista.js';

// --- Elementos de la página ---
const formulario = document.querySelector('#formulario');
const campoNombre = document.querySelector('#nombre');
const contador = document.querySelector('#contador');
const campoTipo = document.querySelector('#tipo');
const campoFrecuencia = document.querySelector('#frecuencia');
const campoEnFlor = document.querySelector('#enflor');
const buscador = document.querySelector('#buscador');
const filtroTipo = document.querySelector('#filtro-tipo');
const soloSedientas = document.querySelector('#solo-sedientas');
const orden = document.querySelector('#orden');
const resumen = document.querySelector('#resumen');
const porTipo = document.querySelector('#por-tipo');
const mensaje = document.querySelector('#mensaje');
const cuerpoTabla = document.querySelector('#tabla-plantas');

// --- Estado de la aplicación: el array vive aquí, no en el servicio ---
let huerto = plantas;

// Aplica búsqueda, filtros y orden, y vuelve a pintar la tabla
function actualizarVista() {
  let lista = huerto;
  // TODO C1: busca por el texto de buscador
  // TODO C2: filtra por el tipo elegido en filtroTipo
  // TODO C4: si soloSedientas está marcada, deja solo las que necesitan riego
  // TODO C3: ordena por el campo elegido en orden

  vista.pintarTabla(lista, cuerpoTabla);
  vista.pintarResumen(lista.length, huerto.length, contarSedientas(huerto), resumen);
  vista.pintarPorTipo(contarPorTipo(lista), porTipo);
}

// --- Arranque ---
actualizarVista();

// --- C1 · Buscar mientras se escribe ---

buscador.addEventListener('input',(buscarPorTexto) => {})

// --- C2 · Filtrar por tipo ---




// --- C3 · Ordenar ---
// TODO

// --- C4 · Solo las plantas que necesitan riego ---



// --- C5 · Regar y arrancar (delegación en la tabla) ---


// --- C6 · Plantar una planta nueva ---
// TODO