// SQL Vežbaonica - korak 2: raspored ekrana i osnovna interakcija.
// Izvršavanje SQL upita dolazi u koraku 3, a zadaci iz JSON fajla u koraku 5.

// Privremeni zadaci (u koraku 5 prelaze u poseban JSON fajl)
const tasks = [
  {
    id: 1,
    title: "Svi učenici",
    level: "Lako",
    description: "Ispiši sve podatke o svim učenicima iz tabele ucenici."
  },
  {
    id: 2,
    title: "Učenici trećeg razreda",
    level: "Lako",
    description: "Ispiši ime i prezime svih učenika koji idu u treći razred."
  },
  {
    id: 3,
    title: "Prosek ocena po predmetu",
    level: "Srednje",
    description: "Za svaki predmet izračunaj prosečnu ocenu. Prikaži predmet i prosek."
  }
];

// Stanje aplikacije
let currentTaskId = tasks[0].id;
const solved = new Set();

// Elementi na stranici
const taskListEl = document.getElementById("task-list");
const taskTitleEl = document.getElementById("task-title");
const taskLevelEl = document.getElementById("task-level");
const taskDescEl = document.getElementById("task-description");
const editorEl = document.getElementById("sql-editor");
const resultEl = document.getElementById("result");
const solvedCountEl = document.getElementById("solved-count");
const totalCountEl = document.getElementById("total-count");

// ---------- Prikaz ----------

function renderTaskList() {
  taskListEl.innerHTML = "";

  tasks.forEach(function (task) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "task-item";
    if (task.id === currentTaskId) btn.classList.add("active");
    if (solved.has(task.id)) btn.classList.add("solved");

    const name = document.createElement("span");
    name.textContent = task.id + ". " + task.title;

    const check = document.createElement("span");
    check.className = "task-check";
    check.textContent = solved.has(task.id) ? "✓" : "○";

    btn.appendChild(name);
    btn.appendChild(check);
    btn.addEventListener("click", function () { selectTask(task.id); });

    li.appendChild(btn);
    taskListEl.appendChild(li);
  });

  solvedCountEl.textContent = solved.size;
  totalCountEl.textContent = tasks.length;
}

function selectTask(id) {
  currentTaskId = id;
  const task = tasks.find(function (t) { return t.id === id; });

  taskTitleEl.textContent = task.title;
  taskLevelEl.textContent = task.level;
  taskDescEl.textContent = task.description;
  editorEl.value = "";
  showResult("Ovde će se pojaviti rezultat upita.", "");
  renderTaskList();
}

function showResult(message, kind) {
  resultEl.textContent = message;
  resultEl.className = "result" + (kind ? " " + kind : "");
}

// ---------- Dugmad ----------

function runQuery() {
  const sql = editorEl.value.trim();
  if (sql === "") {
    showResult("Upiši SQL upit pa pokreni.", "error");
    return;
  }
  // Korak 3: ovde ide pravo izvršavanje upita
  showResult("Izvršavanje upita stiže u koraku 3.", "");
}

function checkSolution() {
  // Korak 5: ovde ide automatska provera rešenja
  showResult("Provera rešenja stiže u koraku 5.", "");
}

function clearEditor() {
  editorEl.value = "";
  editorEl.focus();
}

document.getElementById("btn-run").addEventListener("click", runQuery);
document.getElementById("btn-check").addEventListener("click", checkSolution);
document.getElementById("btn-clear").addEventListener("click", clearEditor);

// Ctrl+Enter pokreće upit
editorEl.addEventListener("keydown", function (event) {
  if (event.ctrlKey && event.key === "Enter") {
    event.preventDefault();
    runQuery();
  }
});

// ---------- Tema (svetla / tamna) ----------

const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

try {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) applyTheme(savedTheme);
} catch (e) {
  // localStorage može biti nedostupan; stranica radi i bez njega
}

themeButton.addEventListener("click", function () {
  const current = document.documentElement.getAttribute("data-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = current ? current === "dark" : prefersDark;
  const next = isDark ? "light" : "dark";

  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// ---------- Pokretanje ----------
selectTask(currentTaskId);
