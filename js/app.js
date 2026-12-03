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





// Esto me sirve para actualizar los controladores
function actualizarContadores() {

    const total = tareas.length;

    const completadas = tareas.filter(function (tarea) {
        return tarea.completada;
    }).length;

    const pendientes = total - completadas;


    let porcentaje = 0;

    if (total > 0) {
        porcentaje = Math.round((completadas / total) * 100);
    }

    progresoTexto.textContent = `${porcentaje} % completado`;
    progresoBarra.style.width = `${porcentaje}%`;

    totalCount.textContent = total;
    completedCount.textContent = completadas;
    pendingCount.textContent = pendientes;

    estadoTareas.hidden = total > 0;

}





//esto es para que me actualice los contadore y el progrego
formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const textoTarea = inputTarea.value.trim();

    if (textoTarea === "") {

        mensajeError.textContent = "Por favor, escribe una tarea.";

        return;
    }


    mensajeError.textContent = "";

    // esto para guardar la tarea en el arreglo
    tareas.push({
        texto: textoTarea,
        completada: false
    });

    // esto para crear un elemento en la lista
    const nuevaTarea = document.createElement("li");


    // esto para colorcar el texto de la tarea
    nuevaTarea.textContent = textoTarea;


    // esto para agregar la tarea al html
    listaTareas.append(nuevaTarea);


    // esto limpia todo el cambo de texto
    inputTarea.value = "";


    // para ocultar el mensaje de la lista vacia
    estadoTareas.hidden = true;


    actualizarContadores();

});

