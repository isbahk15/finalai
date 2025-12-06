document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addButton = document.getElementById('add-button');
    const todoList = document.getElementById('todo-list');

    // Function to load tasks from Local Storage
    const loadTasks = () => {
        const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        tasks.forEach(task => {
            addTaskToDOM(task.text, task.completed);
        });
    };

    // Function to save tasks to Local Storage
    const saveTasks = () => {
        const tasks = [];
        todoList.querySelectorAll('li').forEach(item => {
            tasks.push({
                text: item.querySelector('span').textContent,
                completed: item.classList.contains('completed')
            });
        });
        localStorage.setItem('tasks', JSON.stringify(tasks));
    };

    // Function to create a new task element and add it to the DOM
    const addTaskToDOM = (taskText, isCompleted = false) => {
        const listItem = document.createElement('li');

        // Create the task text span
        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;
        taskSpan.addEventListener('click', () => {
            listItem.classList.toggle('completed');
            saveTasks();
        });

        // Create the delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.addEventListener('click', () => {
            listItem.remove();
            saveTasks();
        });

        listItem.appendChild(taskSpan);
        listItem.appendChild(deleteBtn);

        if (isCompleted) {
            listItem.classList.add('completed');
        }

        todoList.appendChild(listItem);
    };

    // Event listener for the Add Task button
    addButton.addEventListener('click', () => {
        const text = taskInput.value.trim();
        if (text !== '') {
            addTaskToDOM(text);
            saveTasks();
            taskInput.value = ''; // Clear the input field
            taskInput.focus();
        }
    });

    // Allow pressing 'Enter' key to add task
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addButton.click();
        }
    });

    // Load tasks on initial page load
    loadTasks();
});