//Temporary Storage for Todo Items
let todos = [];

//Function to Add Todo Item
function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');

    if (todoInput.value === '' || todoDate.value === '') {
        alert('Please fill in both the todo item and the date');
    } else {
        const newTodo = {
            task: todoInput.value,
            date: todoDate.value
        };

        // Add the new todo to the todo array
        todos.push(newTodo);

        renderTodos();

        // CLear input fields
        todoInput.value = '';
        todoDate.value = '';
    }
 }

// Function to render todo items to DOM
function renderTodos() { 
    const todoList = document.getElementById('todo-list');

    // Clear existing list
    todoList.innerHTML = '';

    // Render each todo list
     todos.forEach((todo, _) => {
        todoList.innerHTML += `
        <li>
            <p class="text-2xl">${todo.task} <span class="text-sm text-gray-500">(${todo.date})</span></p>
            <hr />
        </li>`;
    });
}
//Function to Remove All Todo Items
function removeAllTodo() {

    todos = [];
    renderTodos();

     const todoList = document.getElementById('todo-list');

      // Clear existing list
    todoList.innerHTML = '- Nothing -';


}

//Function to Filter Todo Items
function filterTodoBasedOnDate() {
    todos.sort(function (a, b) {
        return new Date(a.date) - new Date(b.date);
        });
}
