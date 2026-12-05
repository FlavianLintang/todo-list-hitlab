const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const message = document.getElementById("message");
const taskList = document.getElementById("taskList");

// Bonus: ambil data dari localStorage (kalau belum ada, mulai dari array kosong)
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// READ: tampilkan semua tugas sebagai daftar
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.teks;
    if (task.selesai) {
      span.classList.add("selesai");
    }

    // UPDATE: klik teks untuk coret / batalkan coret
    span.addEventListener("click", function () {
      tasks[index].selesai = !tasks[index].selesai;
      saveTasks();
      renderTasks();
    });

    // DELETE: tombol hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Hapus";
    deleteBtn.classList.add("delete-btn");
    deleteBtn.addEventListener("click", function () {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });
}

// CREATE: tambah tugas + validasi
function addTask() {
  const text = taskInput.value.trim();

  if (text === "") {
    message.textContent = "Please insert task";
    return;
  }

  tasks.push({ teks: text, selesai: false });
  saveTasks();
  renderTasks();

  taskInput.value = "";
  message.textContent = "";
  taskInput.focus();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

taskInput.addEventListener("input", function () {
  message.textContent = "";
});

renderTasks();