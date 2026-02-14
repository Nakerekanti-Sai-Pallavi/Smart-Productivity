let tasks = [];

function addTask() {
    const name = document.getElementById("taskName").value;
    const priority = document.getElementById("taskPriority").value;
    const date = document.getElementById("taskDate").value;

    if (name === "") {
        alert("Enter task name");
        return;
    }

    tasks.push({
        name,
        priority,
        date,
        completed: false
    });

    document.getElementById("taskName").value = "";

    renderTasks();
    updateProgress();
}
function renderTasks() {
    const pendingContainer = document.getElementById("pendingTaskList");
    const completedContainer = document.getElementById("completedTaskList");

    pendingContainer.innerHTML = "";
    completedContainer.innerHTML = "";

    // ✅ Sort by Due Date
    tasks.sort((a, b) => {
        if (!a.date) return 1;
        if (!b.date) return -1;

        return new Date(a.date) - new Date(b.date);
    });

    tasks.forEach((task, index) => {
        const card = document.createElement("div");
        card.className = "task-card";

        card.innerHTML = `
            <h3>${task.name}</h3>
            <div class="task-meta">
                Due: ${task.date || "No date"}
            </div>

            <div class="task-actions">
                <button class="complete-btn" onclick="completeTask(${index})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button class="delete-btn" onclick="deleteTask(${index})">
                    Delete
                </button>
            </div>
        `;

        // ✅ Segregation Logic
        if (task.completed) {
            completedContainer.appendChild(card);
        } else {
            pendingContainer.appendChild(card);
        }
    });
}


function completeTask(index) {
    tasks[index].completed = !tasks[index].completed;

    renderTasks();
    updateProgress();
}

function deleteTask(index) {
    tasks.splice(index, 1);

    renderTasks();
    updateProgress();
}

function updateProgress() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    const completedPercent = total === 0 ? 0 : (completed / total) * 100;
    const pendingPercent = total === 0 ? 0 : (pending / total) * 100;

    // ✅ Update Bars
    document.getElementById("completedBar").style.width = completedPercent + "%";
    document.getElementById("pendingBar").style.width = pendingPercent + "%";

    // ✅ Update Numbers
    document.getElementById("completedText").innerText =
        `Completed: ${completed}/${total}`;

    document.getElementById("pendingText").innerText =
        `Pending: ${pending}/${total}`;
}

