
function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task == "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerText = task;

    // Complete task
    li.onclick = function() {
        li.classList.toggle("completed");
        updateTasks();
    };

    // Delete button
    let deleteButton = document.createElement("button");

    deleteButton.innerText = "Delete";
    deleteButton.className = "delete";

    deleteButton.onclick = function(event) {
        event.stopPropagation();
        li.remove();
        updateTasks();
    };

    li.appendChild(deleteButton);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

    updateTasks();
}

// Count completed and pending tasks
function updateTasks() {

    let tasks = document.querySelectorAll("#taskList li");

    let completed = 0;
    let pending = 0;

    tasks.forEach(function(task) {

        if (task.classList.contains("completed")) {
            completed++;
        } else {
            pending++;
        }

    });

    document.getElementById("completed").innerText = completed;

    document.getElementById("pending").innerText = pending;
}
