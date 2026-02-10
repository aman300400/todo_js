const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const completedCounter = document.getElementById("completed-counter");
const uncompletedCounter = document.getElementById("uncompleted-counter");

let editMode = false;
let taskBeingEdited = null;

function addTask() {
    const task = inputBox.value.trim();
    if (!task) {
        alert("Please write down a task");
        return;
    }


    if (editMode && taskBeingEdited) {
        taskBeingEdited.querySelector("label span").textContent = task;
        editMode = false;
        taskBeingEdited = null;
        inputBox.value = "";
        updateCounters();
        return;
    }


    const li = document.createElement("li");
    li.innerHTML = `
        <label>
            <input type="checkbox">
            <span>${task}</span>
        </label>
        <span class="edit-btn">✏️</span>
        <span class="delete-btn">🗑️</span>
        <hr>
    `;

    listContainer.appendChild(li);
    inputBox.value = "";

    const checkbox = li.querySelector("input");
    const editBtn = li.querySelector(".edit-btn");
    const deleteBtn = li.querySelector(".delete-btn");

    checkbox.addEventListener("click", () => {
        if (checkbox.checked) {
            li.classList.add("completed");
        } else {
            li.classList.remove("completed");
        }

        updateCounters();


    });

    editBtn.addEventListener("click", () => {
        inputBox.value = li.querySelector("span").textContent;
        inputBox.focus();
        editMode = true;
        taskBeingEdited = li;
    });

    deleteBtn.addEventListener("click", () => {
        li.remove();
        updateCounters();
    });

    updateCounters();
}

inputBox.addEventListener("keyup", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

function updateCounters() {
    const completedTasks = document.querySelectorAll("li.completed").length;
    const totalTasks = document.querySelectorAll("li").length;

    completedCounter.textContent = completedTasks;
    uncompletedCounter.textContent = totalTasks - completedTasks;
}
