// Actividad 7. Objeto estudiante
// Consigna: Creá un objeto con los datos de un estudiante (nombre, apellido, nota). Mostrá un
// mensaje con todos sus datos y si aprobó o no.
// Objetivo: Practicar la creación y acceso a propiedades de objetos.
const estudiante = {
    nombre: "Alejandro",
    apellido: "Vallejos",
    nota: 67,
}


if(estudiante.nota >= 6) {
    console.log(`Nombre: ${estudiante.nombre} apellido: ${estudiante.apellido} nota: ${estudiante.nota}`);
    console.log("el estudiante aprobo");
}

