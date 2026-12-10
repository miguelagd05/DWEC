// servicio-rutas.js
// =====================================================================
// EXAMEN · SERVICIO DE RUTAS DE SENDERISMO
// Programa aquí las 15 funciones del enunciado.
// Decide tú los parámetros y lo que devuelve cada una.
// Recuerda: funciones puras, sin modificar nunca el array ni las rutas.
// =====================================================================

// ---------------------------------------------------------------------
// Si necesitas funciones auxiliares, escríbelas aquí (sin export)
// ---------------------------------------------------------------------

// =====================================================================
// 1. obtenerRutaPorId
// =====================================================================
export const obtenerRutaPorId = (rutas,id) => {

return rutas.find(ruta => ruta.id === id) ?? "null"

};

// =====================================================================
// 2. agregarRuta
// =====================================================================
export const agregarRuta = (rutas,nueva) => {
  
  const id = rutas.length === 0
  ? 1
  : Math.max(...rutas.map(ruta => ruta.id)) + 1;

  if(rutas.realizada === " "){

    realizada = "false"

  }

  return [

    ...alumnos,

    { id,
      ...nueva
    }

  ]

};

// =====================================================================
// 3. eliminarRuta
// =====================================================================
export const eliminarRuta = (rutas,id) => {
 
  return rutas.filter(ruta => ruta.id !== id)

};

// =====================================================================
// 4. actualizarRuta
// =====================================================================
export const actualizarRuta = (rutas,id,cambios) => {


  return rutas.map(ruta => ruta.id === Number(id) ? {...ruta,...cambios} : ruta

  )

 }





// =====================================================================
// 5. alternarRealizada
// =====================================================================
export const alternarRealizada = (rutas,id,realizada) => {
 
  const rutasPendientes = rutas.filter(ruta => ruta.realizada !== true)

  if(rutas.id === id && rutasPendientes = tru){

   ...ruta,
   realizada = 

  }

};

// =====================================================================
// 6. buscarRutas
// =====================================================================
export const buscarRutas = (rutas,texto) => {
  
if(texto !== rutas.nombre.toLowerCase().trim() || texto !== rutas.provincia.toLowerCase().trim()){
  return `El texto introducido no es válido`
}

else {
  return rutas.filter(ruta => ruta.contains(texto))
}

};

// =====================================================================
// 7. filtrarPorDificultad
// =====================================================================
export const filtrarPorDificultad = (rutas,dificultad) => {

  if(dificultad === "todas"){
    return rutas
  }

  return rutas.filter(ruta => ruta.dificultad === dificultad)

};

// =====================================================================
// 8. filtrarPorDistancia
// =====================================================================
export const filtrarPorDistancia = (rutas,minimo,maximo) => {
  

  return rutas.filter(ruta => ruta.distanciaKm >= minimo && ruta.distanciaKm <= maximo)



};

// =====================================================================
// 9. ordenarRutas
// =====================================================================
export const ordenarRutas = (rutas,campo,orden) => {
  
if(typeof a[campo] === "string"){

  return a[campo].toLocaleCompare(b[campo])

}

if(typeof a[campo] === "numero"){

  return a[campo]-b[campo]

}

if(orden === "desc")

  return [...rutas].sort((a,b) => a[campo] - b[campo])

};

// =====================================================================
// 10. obtenerProvincias
// =====================================================================
export const obtenerProvincias = () => {
  // Tu código aquí
};

// =====================================================================
// 11. contarPorDificultad
// =====================================================================
export const contarPorDificultad = (rutas,dificultad) => {
  
  return 

};

// =====================================================================
// 12. kilometrosRealizados
// =====================================================================
export const kilometrosRealizados = (rutas) => {
  
  
   return rutas.reduce((total,ruta) => total + ruta.distanciaKm 


),0};

// =====================================================================
// 13. rutaMasLarga
// =====================================================================
export const rutaMasLarga = () => {
  // Tu código aquí
};

// =====================================================================
// 14. calcularVelocidades
// =====================================================================
export const calcularVelocidades = (rutas) => {
  

  const velocidad = rutas.forEach(ruta => 
    rutas.distanciaKm / rutas.horas
  )
  
return {

...rutas,
velocidad


}

};

// =====================================================================
// 15. resumenRutas
// =====================================================================
export const resumenRutas = (rutas) => {

  const calcularDesnivelMedio = (rutas) => {

   rutas.reduce((total,rutas) => {

    return (total + rutas.desnivel) / rutas.length

  },0)

  }

  return {

    total: rutas.length,
    desnivelMedio: calcularDesnivelMedio()

  }
  


};
