
const nombre = document.getElementById('nombre');
const boton = document.getElementById('btn-saludar');
const salida = document.getElementById('salida');

boton.addEventListener('click',() => {

const textoNombre = nombre.value    

if(textoNombre === ""){

  salida.textContent = "Introduce un nombre"

}


else {

    salida.textContent = "Hola, " + textoNombre

}
})