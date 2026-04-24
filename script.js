let tasks = [];
let completedTasks = [];

// Navigation (horizontal pages)
function showPage(index) {
  const container = document.querySelector(".container");
  container.style.transform = `translateX(-${index * 100}vw)`;
}

// Add Task
function addTask() {
  const input = document.getElementById("taskInput");
  const value = input.value.trim();

  if (value === "") return;

  tasks.push(value);
  input.value = "";
  renderTasks();
  updateDashboard();
}

// Render Tasks
function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${task}
      <div>
        <button class="complete-btn" onclick="completeTask(${index})">✔</button>
        <button class="delete-btn" onclick="deleteTask(${index})">✖</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

// Complete Task
function completeTask(index) {
  completedTasks.push(tasks[index]);
  tasks.splice(index, 1);
  renderTasks();
  renderCompleted();
  updateDashboard();
}

// Delete Task
function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
  updateDashboard();
}

// Render Completed Tasks
function renderCompleted() {
  const list = document.getElementById("completedList");
  list.innerHTML = "";

  completedTasks.forEach(task => {
    const li = document.createElement("li");
    li.textContent = task;
    list.appendChild(li);
  });
}

// Dashboard Update
function updateDashboard() {
  document.getElementById("totalTasks").textContent = tasks.length;
  document.getElementById("completedTasks").textContent = completedTasks.length;
}

// Initial Render
renderTasks();
renderCompleted();
updateDashboard();