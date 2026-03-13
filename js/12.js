const tecnologias = ['HTML', 'CSS','JavaScript', 'React.js', 'Node.js', 'Nest.js', 'TypeScript']

// for (let i =0; i < tecnologias.length; i++) {
//     console.log(tecnologias[i])
// }


//FOREACH
//Ejecuta una funcion dada
// tecnologias.forEach(function(tech){
//     console.log(tech)
// })


//map
//ESTE GENERA UN NUEVO ARREGLO en base a la condicion o funcion que le esta pasando
// const arrayMap = tecnologias.map(function(tech){
//     return tech
// })
// console.log(arrayMap)


//for ... of
for(let tech of tecnologias){
    console.log(tech)
}
