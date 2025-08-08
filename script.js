console.log("Hello, World!");

let todoList = [];

function validateform() {
    const todoInput = document.getElementById("todo-input").value.trim();
    const dateInput = document.getElementById("date-input").value;

    if (todoInput === '' || dateInput === '') {
        alert("Please enter a todo item and a due date.");
    } else {
        addTodo(todoInput, dateInput);
        document.getElementById("todo-input").value = '';
        document.getElementById("date-input").value = '';
    }
}

function addTodo(todo, date) {
    const todoItem = { task: todo, date: date, completed: false };
    todoList.push(todoItem);
    displayTodos(todoList);
    console.log("Todo added:", todoList);
}

function displayTodos(list) {
    const todoListElement = document.getElementById("todo-list");
    todoListElement.innerHTML = '';

    if (list.length === 0) {
        todoListElement.innerHTML = `<tr><td colspan="4" class="text-center p-3 text-gray-400">No task found</td></tr>`;
        return;
    }

    list.forEach((item, index) => {
        todoListElement.innerHTML += `
            <tr class="border-b border-gray-700">
                <td class="p-2">${item.task}</td>
                <td class="p-2">${item.date}</td>
                <td class="p-2">${item.completed ? "✅ Done" : "⏳ Pending"}</td>
                <td class="p-2">
                    <button onclick="toggleStatus(${index})" class="bg-green-500 px-2 py-1 rounded text-white text-xs mr-1">Check</button>
                    <button onclick="deleteTodo(${index})" class="bg-red-500 px-2 py-1 rounded text-white text-xs">Delete</button>
                </td>
            </tr>
        `;
    });
}

function clearTodos() {
    todoList = [];
    displayTodos(todoList);
    console.log("Todo list cleared.");
}

function deleteTodo(index) {
    todoList.splice(index, 1);
    displayTodos(todoList);
}

function toggleStatus(index) {
    todoList[index].completed = !todoList[index].completed;
    displayTodos(todoList);
}

function filterTodos() {
    const dateFilter = document.getElementById("date-input").value;
    if (dateFilter === '') {
        displayTodos(todoList);
    } else {
        const filtered = todoList.filter(item => item.date === dateFilter);
        displayTodos(filtered);
    }
}