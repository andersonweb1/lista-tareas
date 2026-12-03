// Form y campo de teexto

const formulario = document.querySelector("#tareas-form");
const inputTarea = document.querySelector("#tarea-input");



// Lista de tareas

const listaTareas = document.querySelector("#Lista-tareas");



// Mensajes
const mensajeError = document.querySelector("#error-mensaje");
const estadoTareas = document.querySelector("#estado-tareas");




// Contadores
const totalCount = document.querySelector("#total-count");
const completedCount = document.querySelector("#completed-count");
const pendingCount = document.querySelector("#pending-count");



// Progreso
const progresoTexto = document.querySelector("#progeso-texto");
const progresoBarra = document.querySelector("#progreso-barra");



// en este arreglo se agregaran todas las tareas
let tareas = [];




formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const textoTarea = inputTarea.value.trim();

    console.log(textoTarea);

});
