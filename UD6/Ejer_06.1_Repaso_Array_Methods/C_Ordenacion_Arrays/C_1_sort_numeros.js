const temperaturas = [12, 5, 32, 100, 28, 0, -5];

//========== Ejercicio ========== 

const temperaturasOrden = [...temperaturas].filter(temperatura => temperatura > 0).sort((a,b) => a - b )

console.log(temperaturasOrden)