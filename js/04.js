//OBJETOS
//UN OBJETO ES UNA COLECCION DE PROPIEDADES

//Siempre con llaves
//Propiedad, key, value
const producto = {
    nombre : "Tablet",
    precio : 300,
    disponible: true
}

// console.log(producto)
// console.log(typeof producto)

//EN FORMA DE TABLA
// console.table(producto)

//IMPRIMIR UN SOLO VALOR DEL OBJETO
// console.log(producto.nombre)

//DESTRUCTURING
//ES MEJOR YA QUE NO ESTAMOS CREANDO VARIABLES POR CADA VALOR
// const { nombre, precio, disponible } = producto
// console.log(precio)


//=====OBJECT LITERAL ENHACEMENT========

//CUANDO SE LLAMAN IGUAL CUANDO SE LLAMAN DIFERENTE HAY QUE DECLARALOS autenticado: autenticado2
const autenticado = true
const usuario = "Juan"

const nuevoObjeto = {
     autenticado,
     usuario
}

console.log(nuevoObjeto)