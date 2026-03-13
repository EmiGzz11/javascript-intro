// Optional chaining ' ? '
const alumno = {
    nombre: "Juan",
    clase: " Programacion 1",
    aprobado: true,
    examenes: {
        examen1:90
    }
}

//SI EXISTE MUESTRA EL VALOR SI NO MUESTRA UNDEFINED
console.log( alumno.examenes?.examen1)

console.log('Despues de ALUMNO')


// Nullish coalescing operator (??)
//RETORNA EL VALOR DE LADO DERECHO CUANDO EL LADO IZQUIERO ES NULL O UNDEFINED
const pagina = null ?? 1
console.log(pagina)


