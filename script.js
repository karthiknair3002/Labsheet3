// DOM Elements
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');

// Initialize - Load todos from localStorage
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
});

// Add task when button is clicked
addBtn.addEventListener('click', addTodo);

// Add task when Enter key is pressed
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

function addTodo() {
    const todoText = todoInput.value.trim();

    // Validation
    if (todoText === '') {
        alert('Please enter a task!');
        return;
    }

    if (todoText.length > 100) {
        alert('Task is too long! Please keep it under 100 characters.');
        return;
    }

    // Create todo object
    const todo = {
        id: Date.now(),
        text: todoText
    };

    // Add to DOM
    addTodoToDOM(todo);

    // Save to localStorage
    saveTodo(todo);

    // Clear input
    todoInput.value = '';
    todoInput.focus();

    // Update empty state
    updateEmptyState();
}

function addTodoToDOM(todo) {
    // Create list item
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.setAttribute('data-id', todo.id);

    // Create text span
    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;

    // Create delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteTodo(todo.id));

    // Append elements
    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
}

function deleteTodo(id) {
    // Remove from DOM
    const todoItem = document.querySelector(`[data-id="${id}"]`);
    if (todoItem) {
        todoItem.style.animation = 'slideIn 0.3s ease-in reverse';
        setTimeout(() => {
            todoItem.remove();
            // Remove from localStorage
            removeTodoFromStorage(id);
            // Update empty state
            updateEmptyState();
        }, 300);
    }
}

function saveTodo(todo) {
    // Get existing todos from localStorage
    const todos = getTodosFromStorage();
    // Add new todo
    todos.push(todo);
    // Save back to localStorage
    localStorage.setItem('todos', JSON.stringify(todos));
}

function removeTodoFromStorage(id) {
    // Get existing todos
    const todos = getTodosFromStorage();
    // Filter out the deleted todo
    const updatedTodos = todos.filter(todo => todo.id !== id);
    // Save back to localStorage
    localStorage.setItem('todos', JSON.stringify(updatedTodos));
}

function getTodosFromStorage() {
    const todos = localStorage.getItem('todos');
    return todos ? JSON.parse(todos) : [];
}

function loadTodos() {
    // Get todos from localStorage
    const todos = getTodosFromStorage();
    // Add each todo to DOM
    todos.forEach(todo => {
        addTodoToDOM(todo);
    });
    // Update empty state
    updateEmptyState();
}

function updateEmptyState() {
    if (todoList.children.length === 0) {
        emptyState.classList.add('show');
    } else {
        emptyState.classList.remove('show');
    }
}
