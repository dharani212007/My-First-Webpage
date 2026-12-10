
let taskInput = document.getElementById("taskInput");
let addTaskBtn = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");
let errorMessage = document.getElementById("errorMessage");
addTaskBtn.addEventListener("click", function() {
    let task = taskInput.value.trim();
    if (task === "") {
        errorMessage.innerText = "Please enter a task!";
        return;
    }
    errorMessage.innerText = "";
    let li = document.createElement("li");
    li.innerText = task;
    li.addEventListener("click", function() {
        li.classList.toggle("completed");
    });
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.addEventListener("click", function(event) {
        event.stopPropagation();
        li.remove();
    });
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = "";
});
