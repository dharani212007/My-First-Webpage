

let taskInput = document.getElementById("taskInput");
let addTaskBtn = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");
let errorMessage = document.getElementById("errorMessage");
let taskCount = document.getElementById("taskCount");

function updateCount() {
    let count = taskList.children.length;
    taskCount.innerText = count + " tasks";
}

addTaskBtn.addEventListener("click", function() {

    let task = taskInput.value.trim();

    if (task === "") {
        errorMessage.innerText = "Please enter a task!";
        return;
    }

    errorMessage.innerText = "";

    let li = document.createElement("li");

    let taskText = document.createElement("span");
    taskText.innerText = task;

    taskText.addEventListener("click", function() {
        li.classList.toggle("completed");
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateCount();
    });

    li.appendChild(taskText);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";

    updateCount();
});
