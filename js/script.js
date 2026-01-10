// Temporary Storage for Todo Items
let todos = [];

// Function to Add Todo Item
function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');

    if (!todoInput.value || !todoDate.value) {
        alert('Please fill in both the todo item and the date');
        return;
    }

    todos.push({
        task: todoInput.value,
        date: todoDate.value
    });

    renderTodos();

    todoInput.value = '';
    todoDate.value = '';
}

// Function to render todo items to DOM
function renderTodos() {
    const todoList = document.getElementById('todo-list');

    if (todos.length === 0) {
        todoList.innerHTML = '<li class="text-gray-500">- Nothing -</li>';
        return;
    }

    todoList.innerHTML = todos
        .map(todo => `
            <li>
                <p class="text-2xl">
                    ${todo.task}
                    <span class="text-sm text-gray-500">(${todo.date})</span>
                </p>
                <hr />
            </li>
        `)
        .join('');
}

// Function to Remove All Todo Items
function removeAllTodo() {
    todos = [];
    renderTodos();
}

// Function to Filter Todo Items by Date
let isAscending = true;

function filterTodoBasedOnDate() {
    todos.sort((a, b) => {
        return isAscending
            ? new Date(a.date) - new Date(b.date)   // Ascending
            : new Date(b.date) - new Date(a.date);  // Descending
    });

    isAscending = !isAscending; // toggle order
    renderTodos();
}


