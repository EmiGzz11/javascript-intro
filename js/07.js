//OBJETOS - DESTRUCTURING DE DOS O MAS OBJETOS

const producto = {
    nombre : "Tablet",
    precio : 300,
    disponible: false
}

const cliente = {
    nombre : "Juan",
    premium : true,
    direccion:{
        calle:"Calle Mexico"
    }
}

// const carrito = {
//     cantidad: 1,
//     //NO OBJETO DENTRO DEL OBJETO - SPREAD OPERATOR
//     ...producto
// }

//Crea un objeto con las propiedades de ambos objetos
const nuevoObjeto = {
    ...producto,
    ...cliente
}
console.log(nuevoObjeto)


//Esto es lo mismo que lo de arriba pero menos lineas de codigo y mas entendible
const nuevoObjeto2 = Object.assign(producto, cliente)
console.log(nuevoObjeto2)
