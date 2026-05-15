class TodoList {

    // Constructor: conecta con el DOM
    constructor(inputId, listId, buttonId) {

        // Elemento input donde el usuario escribe
        this.input = document.getElementById(inputId);

        // Lista <ul> donde se mostrarán tareas
        this.list = document.getElementById(listId);

        // Botón para añadir tarea
        this.button = document.getElementById(buttonId);

        // Configuración de eventos
        this.initEvents(); 
    }

    // Eventos de la aplicación
    initEvents() {

        // Cuando se hace clic en el botón -> añadir tarea
        this.button.addEventListener("click", () => this.addTask());
    }

    // Método para añadir tarea
    addTask() {

        // Obtenemos el texto del input
        const text = this.input.value;

        // Evita tareas vacías o solo espacios
        if (text.trim() === "") return;

        // Creamos un elemento <li>
        const li = document.createElement("li");

        // Le asignamos el texto escrito
        li.textContent = text;

        // Lo añadimos a la lista
        this.list.appendChild(li);

        // Limpiamos el input
        this.input.value = "";
    }
}

const todo = new TodoList("taskInput", "taskList", "addBtn");

export function iniciarTodoList() {
    new TodoList("taskInput", "taskList", "addBtn")
}