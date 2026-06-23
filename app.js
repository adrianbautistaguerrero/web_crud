// Referencias al DOM
const form = document.getElementById('crud-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// Estado de la aplicación (Cargar de LocalStorage o array vacío)
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// READ: Función para renderizar las tareas en la pantalla
function renderTasks() {
    taskList.innerHTML = ''; // Limpiar lista
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${task}</span>
            <div class="actions">
                <button class="edit" onclick="updateTask(${index})">Editar</button>
                <button class="delete" onclick="deleteTask(${index})">Eliminar</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

// CREATE: Función para agregar una tarea
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue
    const newTask = taskInput.value.trim();
    if (newTask) {
        tasks.push(newTask);
        saveAndRender();
        taskInput.value = ''; // Limpiar input
    }
});

// UPDATE: Función para actualizar una tarea
function updateTask(index) {
    const updatedTask = prompt('Edita tu tarea:', tasks[index]);
    if (updatedTask !== null && updatedTask.trim() !== '') {
        tasks[index] = updatedTask.trim();
        saveAndRender();
    }
}

// DELETE: Función para eliminar una tarea
function deleteTask(index) {
    if (confirm('¿Estás seguro de eliminar esta tarea?')) {
        tasks.splice(index, 1);
        saveAndRender();
    }
}

// Función auxiliar para guardar en LocalStorage y actualizar la vista
function saveAndRender() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
}

// Renderizado inicial al cargar la página
renderTasks();