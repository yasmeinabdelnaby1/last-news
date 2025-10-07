let input = document.querySelector(".input");
let submit = document.querySelector(".add");
let taskDiv = document.querySelector(".tasks");
let deleteButton = document.querySelector(".deleteAll");
  let searchInput = document.querySelector(".search-input");

let arryTasks = [];

// تحميل البيانات من localStorage
if (localStorage.getItem("task")) {
    arryTasks = JSON.parse(localStorage.getItem("task"));
}

getData();
updateDeleteAllButton();

submit.onclick = function () {
    if (input.value !== "") {
        addTaskToArray(input.value);
        input.value = '';
    } else {
        alert('Please Enter A Task');
    }
};

taskDiv.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) {
        deleteTask(e.target.parentElement.getAttribute("data-id"));
        e.target.parentElement.remove();
    }
    if (e.target.classList.contains("task")) {
        toggleStatusTas(e.target.getAttribute("data-id"));
        e.target.classList.toggle("done");
    }
});

function addTaskToArray(taskText) {
    const task = {
        id: Date.now(),
        title: taskText,
        completed: false,
    };
    arryTasks.push(task);
    addElements(arryTasks);
    addData(arryTasks);
    updateDeleteAllButton();
}

function addElements(tasks) {
    taskDiv.innerHTML = "";
    tasks.forEach((task) => {
        let div = document.createElement("div");
        div.className = "task";
        
        if (task.completed) {
            div.className = "task done";
        }
        
        div.setAttribute("data-id", task.id);
        div.appendChild(document.createTextNode(task.title));
        
        let span = document.createElement("span");
        span.className = "delete";
        span.appendChild(document.createTextNode("Delete"));
        div.appendChild(span);

        taskDiv.appendChild(div);
    });
}

function addData(tasks) {
    window.localStorage.setItem("task", JSON.stringify(tasks));
}

function getData() {
    let toDoItems = window.localStorage.getItem("task");
    if (toDoItems) {
        let tasks = JSON.parse(toDoItems);
        addElements(tasks);
    }
}

function deleteTask(taskId) {
    arryTasks = arryTasks.filter((task) => task.id != taskId);
    addData(arryTasks);
    updateDeleteAllButton();
}

function toggleStatusTas(taskId) {
    for (let i = 0; i < arryTasks.length; i++) {
        if (arryTasks[i].id == taskId) {
            arryTasks[i].completed = !arryTasks[i].completed;
        }
    }
    addData(arryTasks);
}

function deleteAllButton() {
    if (confirm("Are You Sure Delete All Tasks?")) {
        localStorage.clear();
        arryTasks = [];
        addElements(arryTasks);
        updateDeleteAllButton();
    }
}

function updateDeleteAllButton() {
    if (arryTasks.length > 0) {
        deleteButton.innerHTML = `<button id="delete-all-button" onclick="deleteAllButton()">Delete All</button>`;
    } else {
        deleteButton.innerHTML = '';
    }
}

function searchData(value) {
    if (value === "") {
        addElements(arryTasks);
    } else {
        const filteredTasks = arryTasks.filter(task => 
            task.title.toLowerCase().includes(value.toLowerCase())
        );
        addElements(filteredTasks);
    }
}











