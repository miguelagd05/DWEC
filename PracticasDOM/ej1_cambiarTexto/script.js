
const boton = document.getElementById("btn-saludar")

const parrafo = document.getElementById("salida")

boton.addEventListener('click',() => {

    parrafo.textContent = "Hola, usuario"

})
