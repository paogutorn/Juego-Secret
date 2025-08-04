let numSecreto = 0;
let intentos = 0;
let listaNumeroSorteado = [];
let numMaximo = 10; 

function AsignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function VerificarIntento(){
    let numDeUsuario = parseInt(document.getElementById("ValorUsuario").value); 
    
    if (numDeUsuario === numSecreto) {
        AsignarTextoElemento ('p', `Acertaste el número en ${intentos} ${(intentos == 1 ) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled'); 
    } else {
        if (numDeUsuario < numSecreto){
            AsignarTextoElemento ('p', 'El número secreto es mayor');
        } else {
            AsignarTextoElemento ('p', 'El número secreto es menor');
        }
        intentos = intentos + 1; 
        limpiarCaja(); 
     }
      return;
}

function limpiarCaja (){
    document.querySelector(`#ValorUsuario`).value = ''; 
}

function generarNumSecreto() {
    let NumeroGenerado = Math.floor( Math.random()* numMaximo)+1;
    if (listaNumeroSorteado.length == numMaximo){
        AsignarTextoElemento('p','Ya se sortearon todos los números posibles');
    } else { 

        if (listaNumeroSorteado.includes(NumeroGenerado)){
            return generarNumSecreto(); 
        } else {
            listaNumeroSorteado.push(NumeroGenerado); 
            return NumeroGenerado; 
        }
        console.log(NumeroGenerado);
    }
}


function condicionesIniciales(){
    AsignarTextoElemento('h1','Juego del número secreto :)');
    AsignarTextoElemento('p',`Indica un número del 1 al ${numMaximo} por favor`);
    numSecreto = generarNumSecreto();
    intentos = 1;
}

function reiniciarJuego (){
    // limpiar la caja, 
    limpiarCaja();
    // indicar mensaje de intervalo de números
    // generar número aleatoreo
    //inicializar el número de intentos
     condicionesIniciales(); 
    // desabilitar el botón de nvo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true'); 
}

condicionesIniciales(); 


