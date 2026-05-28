
// Actividad 1. Datos personales
// Consigna: Creá variables para tu nombre, edad, carrera y si estás cursando actualmente. Mostrá
// un mensaje completo usando interpolación de strings.
// Pista: Pensá cuáles variables deberían ser const y cuáles let.


const nombre = "Alejandro";
let edad = 23;
const carrera = "Desarrollo de software";
let cursando = "cursando";

const mensaje = `Nombre del estudiante: ${nombre} Edad: ${edad} carrera que cursa: ${carrera} estado de la carrera: ${cursando}`; 

console.log(mensaje);