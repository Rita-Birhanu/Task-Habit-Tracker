feather.replace();

// TASKS
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskCategory = document.getElementById("taskCategory");
const taskList = document.getElementById("taskList");

// HABITS
const habitForm = document.getElementById("habitForm");
const habitInput = document.getElementById("habitInput");
const habitList = document.getElementById("habitList");

// Load from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let habits = JSON.parse(localStorage.getItem("habits")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function saveHabits() {
  localStorage.setItem("habits", JSON.stringify(habits));
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";
    li.draggable = true;

    const span = document.createElement("span");
    span.textContent = `[${task.category}] ${task.title}`;
    span.addEventListener("click", () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";
    delBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

function renderHabits() {
  habitList.innerHTML = "";
  habits.forEach((habit, index) => {
    const li = document.createElement("li");
    li.textContent = habit.title;
    li.className = habit.completed ? "completed" : "";
    li.addEventListener("click", () => {
      habits[index].completed = !habits[index].completed;
      saveHabits();
      renderHabits();
    });

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.className = "delete-btn";
    delBtn.addEventListener("click", () => {
      habits.splice(index, 1);
      saveHabits();
      renderHabits();
    });

    li.appendChild(delBtn);
    habitList.appendChild(li);
  });
}

// Add task
taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  tasks.push({
    title: taskInput.value,
    category: taskCategory.value,
    completed: false,
  });
  taskInput.value = "";
  saveTasks();
  renderTasks();
});

// Add habit
habitForm.addEventListener("submit", (e) => {
  e.preventDefault();
  habits.push({
    title: habitInput.value,
    completed: false,
  });
  habitInput.value = "";
  saveHabits();
  renderHabits();
});

// Initial render
renderTasks();
renderHabits();

// Drag & Drop for tasks
let draggedIndex = null;

taskList.addEventListener("dragstart", (e) => {
  draggedIndex = Array.from(taskList.children).indexOf(e.target);
});

taskList.addEventListener("dragover", (e) => {
  e.preventDefault();
});

taskList.addEventListener("drop", (e) => {
  const targetIndex = Array.from(taskList.children).indexOf(
    e.target.closest("li")
  );
  if (draggedIndex === null || targetIndex === -1) return;

  const movedTask = tasks.splice(draggedIndex, 1)[0];
  tasks.splice(targetIndex, 0, movedTask);
  saveTasks();
  renderTasks();
  draggedIndex = null;
});

// Smooth scroll navigation
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    target.scrollIntoView({ behavior: "smooth" });
  });
});
