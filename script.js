
let task = document.querySelector(".task");
let addBtn = document.querySelector(".add-btn");
let taskList = document.querySelector(".task-list");

function addTask() {
    
    if (task.value.trim() === "") {
        alert("Please enter a task!");
        return;
    }

    
    let newTask = document.createElement("li");
    newTask.textContent = task.value;
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    
    deleteBtn.addEventListener("click", function() {
        newTask.remove();
    });

    
    newTask.appendChild(deleteBtn);

    
    taskList.appendChild(newTask);

    
    task.value = "";
}


addBtn.addEventListener("click", addTask);
