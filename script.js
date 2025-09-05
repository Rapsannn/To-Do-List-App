let taskInput = document.getElementById("taskInput");
let addButton = document.getElementById("addButton");
let taskList = document.getElementById("taskList");

let tasks = []; 

function renderTask() {
    taskList.innerHTML = "";
    tasks.forEach((task,index) => {
        const li = document.createElement("li");
        li.textContent = task;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-button");

        deleteButton.addEventListener("click", () => {
            deleteTask(index);
        })
        
        li.appendChild(deleteButton);
        
        taskList.appendChild(li);
    })
}

function addTask () {
    const task = taskInput.value.trim();

    if (task === "") {
        alert("Lu Gak Ngetik Apa-Apa Kocakk!!");
    } else if (task === "irreng") {
        alert("jangan oi");
    } else {
        tasks.push(task);

        renderTask();

        taskInput.value = "";
    }
}

addButton.addEventListener("click", addTask)
taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
}) 

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTask();
}

renderTask();