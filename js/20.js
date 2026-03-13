const saldo = 1000
const pagar = 1200
const tarjeta = false

//Logical or y logical And
// || Or - al menos una se cumple
// && And - revisa que todas se cumplan

if(saldo > pagar || tarjeta){
        console.log('Puedes pagar')
}else{
    console.log('No no puedes pagar')
}