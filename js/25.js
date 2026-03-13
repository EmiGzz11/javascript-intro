// Fetch API con Promises

const url = 'https://jsonplaceholder.typicode.com/comments'

// conexion
fetch(url)
//si hay una respuesta la quiero como json
    .then((response) =>{
        if(response.ok){
            return response.json()
        }
            throw new Error('Hubo un error...')
    })
 //va mostrando los datos    
    .then( data => {
        console.log(data)
    })

    //para obtener un error
    .catch(error =>{
        console.log(error.message)
    })
