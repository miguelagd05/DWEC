// servicio-huerto.js — TU SERVICIO (Parte A)
// Cada función tiene ahora un cuerpo provisional (return …) para que la página no falle:
// BÓRRALO y escribe el tuyo.

// ---------------------------------------------------------------------
// AYUDANTES (ya hechos)
// ---------------------------------------------------------------------

// El id puede llegar como número (3) o como texto ('3', desde la página)
const esLaPlanta = (planta, id) => planta.id === Number(id);

// Una planta necesita riego si lleva sin regarse tantos días como su frecuencia o más
export const necesitaRiego = (planta) => planta.diasSinRegar >= planta.frecuenciaRiego;

// ---------------------------------------------------------------------
// 1. CAMBIAR
// ---------------------------------------------------------------------

export const agregarPlanta = (plantas, datos) => {
  
  let mayorId = 0;
  
  for (const p of plantas) {
    if (p.id > mayorId) {
      mayorId = c.id;
    }
    return mayorId + 1;
  }
  
  return [plantas,datos]
};

export const eliminarPlanta = (plantas, id) => {
  return plantas.filter(planta => planta.id !== id)
};

export const regarPlanta = (plantas, id) => {
  
  if(plantas.id === id){

    diasSinRegar = 0

  }

  return plantas.filter(plantas.id === id)

};

// ---------------------------------------------------------------------
// 2. BUSCAR, FILTRAR Y ORDENAR
// ---------------------------------------------------------------------

export const obtenerPlantaPorId = (plantas, id) => {
  
return plantas.find(planta => planta.id === id)

};

export const buscarPlantas = (plantas, texto) => {
  
  if(texto !== plantas.nombre.toLowerCase().trim()) {

    return plantas

  }

  return plantas.filter(planta => planta.nombre.toLowerCase().contains(texto))

};

export const filtrarPorTipo = (plantas, tipo) => {
 
    if(tipo === "todos"){
      return plantas
    }

    return plantas.filter(planta => planta.tipo === tipo)
};

export const plantasSedientas = (plantas) => {
  
return plantas.filter(planta => planta.diasSinRegar >= planta.frecuenciaRiego)

};

export const ordenarPlantas = (plantas, campo = 'nombre') => {
  
  if (campo === 'nombre') {

    return a[campo].toLocaleCompare(b[campo], 'es')

  }

  else if (campo === "diasSinRegar"){
    return a[campo] - b[campo]
  }

    if(a[campo]<b[campo]) {
      return -1
    }

    if(a[campo] > b[campo]) {
      return 1
    }
    
    if(a[campo] === b[campo]) {
      return 0
    }
};

// ---------------------------------------------------------------------
// 3. RESUMIR
// ---------------------------------------------------------------------

export const contarSedientas = (plantas) => {

  return plantasSedientas.length()

};

export const contarPorTipo = (plantas) => {
  
  return {

    categoria: + `${categoria.value}` + ':' + categoria.length() 

  }
};
