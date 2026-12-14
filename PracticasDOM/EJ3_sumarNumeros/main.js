
const numero1 = document.getElementById("numero1")
const numero2 = document.getElementById("numero2")

const boton = document.getElementById("btn-sumar")

const parrafo = document.getElementById("resultado")

function sumar(a,b) {

    return a + b

}

boton.addEventListener('click', () => {

    const num1 = Number(numero1.value)

    const num2 = Number(numero2.value)

    const resultado = sumar(num1,num2)
    parrafo.textContent = resultado
})