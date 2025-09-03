
function addTask() {
    let task = taskInput.value;
    console.log(task);

    if (task == "") {
        alert("Please fill the form!!");
    } else {
        let li = document.createElement('li');
        li.className = "flex items-center justify-between border rounded-xl px-4 py-2";

        li.innerHTML = `
            <div class="flex items-center gap-2">
                <img src="https://cdn-icons-png.flaticon.com/512/190/190411.png" 
                     alt="validation icon" class="w-5 h-5"/>
                <span class="task-text">${task}</span>
            </div>
            <div class="flex items-center gap-3">
                <button onclick="editTask(this)" class="text-blue-600">
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button onclick="this.parentElement.parentElement.remove()" class="text-red-600">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;

        taskList.appendChild(li);
        taskInput.value = "";
    }
}

function editTask(button) {
    let span = button.closest("li").querySelector(".task-text");
    let newTask = prompt("Edit your task:", span.textContent);
    if (newTask !== null && newTask.trim() !== "") {
        span.textContent = newTask;
    }
}