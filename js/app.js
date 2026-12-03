// Form y campo de teexto

const formulario = document.querySelector("#tareas-form");
const inputTarea = document.querySelector("#tareas-input");



// Lista de tareas

const listaTareas = document.querySelector("#lista-tareas");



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

    if (textoTarea === "") {

        mensajeError.textContent = "Por favor, escribe una tarea.";

        return;
    }

    mensajeError.textContent = "";

    console.log("Tarea válida:", textoTarea);

});

