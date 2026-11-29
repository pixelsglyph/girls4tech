// ---------- Basics in the console ----------
const name = "Ada";
let year = 1843;
console.log(`Hello, ${name}! First algorithm in ${year}.`);

const langs = ["HTML", "CSS", "JavaScript", "Git"];
for (const lang of langs) {
  console.log(`I studied ${lang}`);
}
console.log(langs.map((lang) => lang.toUpperCase()));

// ---------- 1. Events: dark mode ----------
document.querySelector("#theme-btn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// ---------- 2. Functions and conditionals ----------
function ageGroup(age) {
  if (age >= 60) return "Senior";
  if (age >= 18) return "Adult";
  if (age >= 12) return "Teen";
  return "Child";
}

document.querySelector("#age-btn").addEventListener("click", () => {
  const input = document.querySelector("#age");
  const result = document.querySelector("#age-result");
  const age = Number(input.value);

  if (input.value === "" || age < 0) {
    result.textContent = "Please type a valid age.";
    return;
  }
  result.textContent = `Group: ${ageGroup(age)}`;
});

// ---------- 3. Counter ----------
let count = 0;
const countEl = document.querySelector("#count");

function updateCount(step) {
  count += step;
  countEl.textContent = count;
  countEl.style.color = count < 0 ? "crimson" : "inherit";
}

document.querySelector("#plus").addEventListener("click", () => updateCount(1));
document.querySelector("#minus").addEventListener("click", () => updateCount(-1));

// ---------- 4. To-do list ----------
const tasks = [];
const taskInput = document.querySelector("#task");
const taskList = document.querySelector("#tasks");

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = `${task} `;

    const remove = document.createElement("button");
    remove.textContent = "✕";
    remove.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
    });

    li.appendChild(remove);
    taskList.appendChild(li);
  });
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push(text);
  taskInput.value = "";
  renderTasks();
}

document.querySelector("#add-task").addEventListener("click", addTask);
taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});
