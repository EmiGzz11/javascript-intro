//OBJETOS - MANIPULACION

const producto = {
    nombre : "Tablet",
    precio : 300,
    disponible: false
}

// Hace que no modifique el objeto, no agrega, no reescribe y no elimina propiedades
//Object.freeze(producto)

//Permite modificar las propiedades existentes pero no agrega ni elimina propiedades
// Object.seal(producto)

//REESCRIBIR UN VALOR
producto.disponible = true

//Sino existe, lo va a anadir
producto.imagen = "imagen.jpg"

//Eliminar propiedad
delete producto.precio

console.log(producto)

//DOCUMENTACION MDN HAY MUCHOS METODOS