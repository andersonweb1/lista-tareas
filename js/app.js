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

let siguienteId = 1;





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




// esto crea y muestra uan tarea
function mostrarTarea(tarea) {

    const nuevaTarea = document.createElement("li");

    nuevaTarea.dataset.id = tarea.id;

    const textoElemento = document.createElement("span");
    textoElemento.textContent = tarea.texto;

    const botonCompletar = document.createElement("button");
    botonCompletar.textContent = "Completar";
    botonCompletar.type = "button";
    botonCompletar.dataset.accion = "completar";

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.type = "button";
    botonEliminar.dataset.accion = "eliminar";

    nuevaTarea.append(
        textoElemento,
        botonCompletar,
        botonEliminar
    );

    listaTareas.append(nuevaTarea);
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
    const nuevaTarea = {
        id: siguienteId,
        texto: textoTarea,
        completada: false
    };

    siguienteId++;

    tareas.push(nuevaTarea);

    mostrarTarea(nuevaTarea);


    // esto limpia todo el cambo de texto
    inputTarea.value = "";


    // para ocultar el mensaje de la lista vacia
    estadoTareas.hidden = true;


    actualizarContadores();

});


// esto sirve para que cuando yo haga clink dectecte las tareas
listaTareas.addEventListener("click", function (event) {

    const boton = event.target;

    if (boton.dataset.accion === "completar") {

        const elementoTarea = boton.parentElement;

        const textoTarea = elementoTarea.querySelector("span");

        const tarea = tareas.find(function (tarea) {
            return tarea.texto === textoTarea.textContent;
        });

        tarea.completada = !tarea.completada;

        elementoTarea.classList.toggle("completada");

        boton.textContent = tarea.completada
            ? "Desmarcar"
            : "Completar";

        actualizarContadores();
    }



    if (boton.dataset.accion === "eliminar") {

        const elementoTarea = boton.parentElement;

        const textoTarea = elementoTarea.querySelector("span");

        tareas = tareas.filter(function (tarea) {
            return tarea.texto !== textoTarea.textContent;
        });

        elementoTarea.remove();

        actualizarContadores();
    }

});

