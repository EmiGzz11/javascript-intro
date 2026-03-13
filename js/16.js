//Funciones que retornan valores

// const sumar = function(numero1 = 0, numero2 = 0 ){
//     //el return regresa un valor
//     return numero1 + numero2
// }

// function sumar(numero1 = 0, numero2 = 0){
//     return numero1+numero2
// }

//No necesita el return cuando no hay mas de 1 linea
const sumar = (numero1 = 0, numero2 = 0 ) => numero1 + numero2

const resultado = sumar(10,20)

console.log(resultado)
