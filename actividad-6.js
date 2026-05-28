// Actividad 6. Pares e impares
// Consigna: Recorrer los números del 1 al 20 y mostrar si cada número es par o impar.
// Objetivo: Usar módulo y condicionales.
// Pista: Recordá que numero % 2 === 0 permite saber si un número es par.

let numeroB = 1;

for ( let i = 0; i <= 20; i++ ){

    if(numeroB % 2 === 0) {
        console.log(`El numero ${numeroB} es par!`);
    }else {
        console.log(`El numero ${numeroB} es impart`);
    }
    numeroB ++;
}
