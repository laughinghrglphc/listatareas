const input = document.getElementById("inputTarea");

const botonAgregar = document.getElementById("btnAgregar");

const lista = document.getElementById("listaTareas");



// Evento del botón agregar
botonAgregar.addEventListener("click", agregarTarea);



// Función para agregar tareas
function agregarTarea(){

    // Guardar texto del input
    const texto = input.value;


    // Evitar tareas vacías
    if(texto === ""){
        alert("Escribe una tarea");
        return;
    }


    // Crear elemento li
    const li = document.createElement("li");


    // Agregar contenido al li
    li.innerHTML = `

        ${texto}

        <button class="btnEliminar">
            Eliminar
        </button>

    `;


    // Buscar botón eliminar
    const botonEliminar = li.querySelector(".btnEliminar");


    // Evento eliminar
    botonEliminar.addEventListener("click", function(){

        li.remove();

    });


    // Agregar tarea a la lista
    lista.appendChild(li);


    // Limpiar input
    input.value = "";

}
