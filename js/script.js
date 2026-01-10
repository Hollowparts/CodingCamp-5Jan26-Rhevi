// Temporary storage for todos
let todos = [];
let isAscending = true;

// Add Todo
function addTodo() {
    const todoInput = document.getElementById("todo-input");
    const todoDate = document.getElementById("todo-date");

    if (!todoInput.value || !todoDate.value) {
        alert("Please fill in both fields");
        return;
    }

    todos.push({
        task: todoInput.value,
        date: todoDate.value,
        completed: false
    });

    todoInput.value = "";
    todoDate.value = "";

    renderTodos();
}

// Toggle completed state
function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    renderTodos();
}

// Delete single todo
function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}

// Remove all todos
function removeAllTodo() {
    todos = [];
    renderTodos();
}

// Sort by date (toggle asc / desc)
function filterTodoBasedOnDate() {
    todos.sort((a, b) =>
        isAscending
            ? new Date(a.date) - new Date(b.date)
            : new Date(b.date) - new Date(a.date)
    );

    isAscending = !isAscending;
    renderTodos();
}

// Render todos
function renderTodos() {
    const todoList = document.getElementById("todo-list");

    if (todos.length === 0) {
        todoList.innerHTML = "<li class='text-gray-500'>- Nothing -</li>";
        return;
    }

    todoList.innerHTML = todos
        .map(
            (todo, index) => `
            <li class="flex items-center justify-between py-2 border-b">

                <!-- Checkbox -->
                <input
                    type="checkbox"
                    ${todo.completed ? "checked" : ""}
                    onclick="toggleTodo(${index})"
                />

                <!-- Task + Date (middle line appears here) -->
                <div class="todo-wrapper flex justify-between items-center flex-1 mx-4 ${
                    todo.completed ? "completed text-gray-400" : "text-gray-800"
                }">
                    <span>${todo.task}</span>
                    <span class="text-sm">${todo.date}</span>
                </div>

                <!-- Delete -->
                <button
                    onclick="deleteTodo(${index})"
                    class="text-red-600 hover:text-red-800 font-bold"
                >
                    ❌
                </button>
            </li>
        `
        )
        .join("");
}





