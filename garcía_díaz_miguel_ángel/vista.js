// vista.js — PARTE B: lo programas tú.
// La vista SOLO pinta: recibe datos y los coloca en la página.
// No guarda datos, no modifica el array de plantas y no llama a las funciones que cambian la lista.
// Puedes usar innerHTML con plantillas literales (`...${dato}...`) o createElement.


export function pintarTabla(lista, cuerpoTabla) {

    let filas = '';

    if (lista.length === 0) {
    filas = '<tr><td colspan="7">No hay plantas</td></tr>';
    }

    if(!lista.necesitaRiego){
      estado = "Bien"
    }

    if (lista.enFlor === true){
      return 'Si'
    }
    else if (lista.enFlor === false){
      return 'No'
    }

    for(const p of lista){

    
      filas += `<tr class="${claseFila}">
      <td>${p.nombre}</td>
      <td>${p.tipo}</td>
      <td>${p.diasSinRegar}</td>
      <td>${p.frecuenciaRiego} + 'dias'</td>
      <td>${p.frecuenciaRiego} + 'dias'</td>
      <td>${p.enFlor}</td>
      <td class = "estado">${p.estado}</td>
      <td>
        <button data-accion="oferta" data-id="${p.id}">Oferta</button>
        <button data-accion="borrar" data-id="${p.id}">Borrar</button>
      </td>
    </tr>`;
}
    cuerpoTabla.innerHTML = filas

}


export function pintarResumen(mostradas, total, sedientas, elemento) {
  
elemento.textContent = 'Mostrando ' + mostradas + 'de' + total + 'plantas · Necesitan riego : ' + sedientas

}


export function pintarPorTipo(conteo, elemento) {
  
elemento.textContent = 'Por tipo: aromática ' + conteo[aromática] + ''

if(elemento === ""){
  elemento.textContent = 'Por tipo: sin plantas'
}
}
