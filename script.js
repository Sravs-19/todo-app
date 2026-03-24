// Load tasks from localStorage when page loads
window.onload = function () {
    loadTasks();
};

function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    createTaskElement(task);
    saveTask(task);

    input.value = "";
}

function createTaskElement(task, isCompleted = false) {
    let li = document.createElement("li");
    li.textContent = task;

    if (isCompleted) {
        li.classList.add("completed");
    }

    // Mark complete
    li.onclick = function () {
        li.classList.toggle("completed");
        updateStorage();
    };

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function (e) {
        e.stopPropagation();
        li.remove();
        updateStorage();
    };

    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);
}

function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ text: task, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTaskElement(task.text, task.completed);
    });
}

function updateStorage() {
    let taskElements = document.querySelectorAll("li");
    let tasks = [];

    taskElements.forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}