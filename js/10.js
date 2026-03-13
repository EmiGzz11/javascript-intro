const tecnologias = ["HTML","CSS", "JavaScript", "React.js", "Node.js"]
// tecnologias.push("Nest.js")
// console.table(tecnologias)

// const nuevoArreglo = [...tecnologias, 'Nest.js']
// console.table(nuevoArreglo)

//elimina el primero
// tecnologias.shift()
// console.table(tecnologias)


//ACCEDE A LOS VALORES DE FORMA INDIVIDUAL
// const tecnologias2 = tecnologias.filter(function(tech){
//     console.log(tech)
// })

//filtra los valores dependiendo de la condicional
// const tecnologias2 = tecnologias.filter(function(tech){
//     if(tech!=="HTML"){
//         return tech
//     }
// })



const tecnologias2 = tecnologias.map(function(tech){
    if(tech === 'Node.js'){
        return 'Nest.js'
    } else{
        return tech
    }
})
console.log(tecnologias2)
