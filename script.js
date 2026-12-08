const EXERCISES_DB = {
  Peito: [
    "Supino reto com barra",
    "Supino inclinado com halteres",
    "Supino declinado",
    "Crucifixo reto com halteres",
    "Peck deck",
    "Cross over polia alta",
    "Flexão de braço",
    "Supino na máquina articulada"
  ],
  Costas: [
    "Puxada frontal aberta",
    "Remada curvada com barra",
    "Remada baixa triângulo",
    "Serrote com halter",
    "Pulldown na polia",
    "Barra fixa"
  ],
  Pernas: [
    "Agachamento livre",
    "Leg press 45°",
    "Cadeira extensora",
    "Mesa flexora",
    "Stiff com barra",
    "Panturrilha em pé"
  ],
  Ombros: [
    "Desenvolvimento com halteres",
    "Elevação lateral",
    "Elevação frontal",
    "Crucifixo inverso"
  ],
  "Bíceps e Tríceps": [
    "Rosca direta com barra",
    "Rosca alternada",
    "Tríceps corda na polia",
    "Tríceps testa"
  ]
};

const LETTERS = ["A", "B", "C", "D", "E"];
const LETTER_COLORS = {
  A: "#8ab4f8",
  B: "#81c995",
  C: "#fdd663",
  D: "#f28b82",
  E: "#c58af9"
};

const MONTH_NAMES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

const MAX_EXERCISES = 25;

// Estado da aplicação (carrega do localStorage se existir)
let state = JSON.parse(localStorage.getItem("treinoAppState")) || {
  selectedMuscle: "Peito",
  targetWorkout: "A",
  workouts: { A: [], B: [], C: [], D: [], E: [] },
  activeCalendarLetter: "A",
  calendarMarks: {}
};

function saveState() {
  localStorage.setItem("treinoAppState", JSON.stringify(state));
}

// Elementos DOM
const muscleSelect = document.getElementById("muscle-select");
const targetWorkoutSelect = document.getElementById("target-workout-select");
const exerciseGrid = document.getElementById("exercise-grid");
const workoutsGrid = document.getElementById("workouts-grid");
const totalExercisesBadge = document.getElementById("total-exercises-badge");
const calendarLetterSelect = document.getElementById("calendar-letter-select");
const activeLetterLabel = document.getElementById("active-letter-label");
const completedDaysBadge = document.getElementById("completed-days-badge");
const letterCounters = document.getElementById("letter-counters");
const calendarDaysGrid = document.getElementById("calendar-days-grid");
const calendarMonthTitle = document.getElementById("calendar-month-title");
const calendarDaysCount = document.getElementById("calendar-days-count");

// 1. Renderiza exercícios do grupo muscular (apenas o nome)
function renderExercises() {
  const list = EXERCISES_DB[state.selectedMuscle] || [];
  exerciseGrid.innerHTML = "";

  list.forEach((exerciseName) => {
    const card = document.createElement("div");
    card.className = "exercise-card";
    card.innerHTML = `
      <div class="exercise-card-top">
        <div class="exercise-name">${exerciseName}</div>
        <span class="add-icon">⊕</span>
      </div>
    `;
    card.addEventListener("click", () => addExerciseToWorkout(exerciseName));
    exerciseGrid.appendChild(card);
  });
}

function getTotalExercisesCount() {
  return LETTERS.reduce((sum, l) => sum + state.workouts[l].length, 0);
}

function addExerciseToWorkout(exerciseName) {
  if (getTotalExercisesCount() >= MAX_EXERCISES) {
    alert("Limite máximo de 25 exercícios na ficha semanal atingido!");
    return;
  }
  state.workouts[state.targetWorkout].push({
    name: exerciseName,
    series: "",
    reps: ""
  });
  saveState();
  renderWorkouts();
}

function updateExerciseField(letter, index, field, value) {
  if (state.workouts[letter] && state.workouts[letter][index]) {
    state.workouts[letter][index][field] = value;
    saveState();
  }
}

function removeExerciseFromWorkout(letter, index, event) {
  event.stopPropagation();
  state.workouts[letter].splice(index, 1);
  saveState();
  renderWorkouts();
}

// 2. Renderiza cards da Ficha Semanal (A - E) com campos de Séries e Repetições
function renderWorkouts() {
  const total = getTotalExercisesCount();
  totalExercisesBadge.textContent = `${total} / ${MAX_EXERCISES}`;
  targetWorkoutSelect.value = state.targetWorkout;
  workoutsGrid.innerHTML = "";

  LETTERS.forEach((letter) => {
    const list = state.workouts[letter];
    const isActive = state.targetWorkout === letter;

    const box = document.createElement("div");
    box.className = `workout-box ${isActive ? "active" : ""}`;
    box.addEventListener("click", () => {
      state.targetWorkout = letter;
      saveState();
      renderWorkouts();
    });

    let bodyHTML = "";
    if (list.length === 0) {
      bodyHTML = `
        <div class="workout-empty-msg">
          ${isActive ? "Clique em um exercício acima" : "Clique para selecionar"}
        </div>
      `;
    } else {
      const items = list
        .map(
          (item, idx) => `
          <li class="workout-item" onclick="event.stopPropagation()">
            <div class="workout-item-header">
              <span class="workout-item-name">${item.name}</span>
              <button class="remove-ex-btn" title="Remover" onclick="removeExerciseFromWorkout('${letter}', ${idx}, event)">✕</button>
            </div>
            <div class="workout-item-inputs">
              <div class="input-field-group">
                <label>Séries</label>
                <input 
                  type="text" 
                  inputmode="numeric"
                  placeholder="Ex: 4" 
                  value="${item.series || ""}" 
                  oninput="updateExerciseField('${letter}', ${idx}, 'series', this.value)"
                  />
                  </div>
                  <div class="input-field-group">
                  <label>Reps</label>
                  <input 
                  type="text" 
                  placeholder="Ex: 12" 
                  value="${item.reps || ""}" 
                  oninput="updateExerciseField('${letter}', ${idx}, 'reps', this.value)"
                  />
                  </div>
                  </div>
                  <button class="img-zoom" title="imagem">Ver imagem</button>
          </li>
        `
        )
        .join("");
      bodyHTML = `<ul class="workout-list">${items}</ul>`;
    }

    box.innerHTML = `
      <div class="workout-box-header">
        <div class="workout-title-wrap">
          <span class="letter-pill">${letter}</span>
          <span>Treino ${letter}</span>
        </div>
        <span class="workout-count">${list.length}</span>
      </div>
      ${bodyHTML}
    `;

    workoutsGrid.appendChild(box);
  });
}

// 3. Renderiza Calendário dinâmico conforme data atual
function renderCalendar() {
  calendarLetterSelect.value = state.activeCalendarLetter;
  activeLetterLabel.textContent = `Treino ${state.activeCalendarLetter}`;
  activeLetterLabel.style.color = LETTER_COLORS[state.activeCalendarLetter];

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const todayDay = now.getDate();

  const startDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
  const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();

  if (calendarMonthTitle) {
    calendarMonthTitle.textContent = `${MONTH_NAMES[currentMonth]} de ${currentYear}`;
  }
  if (calendarDaysCount) {
    calendarDaysCount.textContent = `${totalDays} dias`;
  }

  const monthPrefix = `${currentYear}-${currentMonth}-`;

  const counts = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  let completedCount = 0;

  Object.entries(state.calendarMarks).forEach(([key, letter]) => {
    if (key.startsWith(monthPrefix) && counts[letter] !== undefined) {
      counts[letter]++;
      completedCount++;
    }
  });

  completedDaysBadge.textContent = `${completedCount} dias concluídos`;

  letterCounters.innerHTML = LETTERS.map(
    (l) => `
    <div class="counter-item">
      <span class="dot" style="background-color: ${LETTER_COLORS[l]}"></span>
      <span>${l}: ${counts[l]}</span>
    </div>
  `
  ).join("");

  calendarDaysGrid.innerHTML = "";

  for (let i = 0; i < startDayOfWeek; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.className = "day-cell empty";
    calendarDaysGrid.appendChild(emptyCell);
  }

  for (let day = 1; day <= totalDays; day++) {
    const dateKey = `${monthPrefix}${day}`;
    const assignedLetter = state.calendarMarks[dateKey] || null;
    const isToday = day === todayDay;

    const cell = document.createElement("div");
    cell.className = `day-cell ${isToday ? "today" : ""}`;

    cell.addEventListener("click", () => {
      if (state.calendarMarks[dateKey] === state.activeCalendarLetter) {
        delete state.calendarMarks[dateKey];
      } else {
        state.calendarMarks[dateKey] = state.activeCalendarLetter;
      }
      saveState();
      renderCalendar();
    });

    const lettersRow = LETTERS.map((l) => {
      const isSelected = assignedLetter === l;
      return `<span class="mini-letter ${isSelected ? "selected-" + l : ""}" data-day="${day}" data-letter="${l}">${l}</span>`;
    }).join("");

    cell.innerHTML = `
      <div class="day-top">
        <span>${day}</span>
        ${isToday ? '<span class="today-dot" title="Hoje"></span>' : ""}
      </div>
      <div class="day-letters">${lettersRow}</div>
    `;

    cell.querySelectorAll(".mini-letter").forEach((span) => {
      span.addEventListener("click", (e) => {
        e.stopPropagation();
        const clickedLetter = span.getAttribute("data-letter");
        if (state.calendarMarks[dateKey] === clickedLetter) {
          delete state.calendarMarks[dateKey];
        } else {
          state.calendarMarks[dateKey] = clickedLetter;
        }
        saveState();
        renderCalendar();
      });
    });

    calendarDaysGrid.appendChild(cell);
  }
}

// Eventos dos controles
muscleSelect.addEventListener("change", (e) => {
  state.selectedMuscle = e.target.value;
  saveState();
  renderExercises();
});

targetWorkoutSelect.addEventListener("change", (e) => {
  state.targetWorkout = e.target.value;
  saveState();

  renderWorkouts();
});
calendarLetterSelect.addEventListener("change", (e) => {
  state.activeCalendarLetter = e.target.value;
  saveState();
  renderCalendar();
});
document.getElementById("btn-suggest").addEventListener("click", () => {
  state.workouts = {
    A: [
      { name: EXERCISES_DB.Peito[0], series: "4", reps: "10" },
      { name: EXERCISES_DB.Peito[1], series: "4", reps: "10" },
      { name: EXERCISES_DB.Peito[4], series: "3", reps: "15" }
    ],
    B: [
      { name: EXERCISES_DB.Costas[0], series: "4", reps: "10" },
      { name: EXERCISES_DB.Costas[1], series: "4", reps: "10" },
      { name: EXERCISES_DB.Costas[2], series: "3", reps: "12" }
    ],
    C: [
      { name: EXERCISES_DB.Pernas[0], series: "4", reps: "10" },
      { name: EXERCISES_DB.Pernas[1], series: "4", reps: "12" },
      { name: EXERCISES_DB.Pernas[2], series: "3", reps: "15" }
    ],
    D: [
      { name: EXERCISES_DB.Ombros[0], series: "4", reps: "10" },
      { name: EXERCISES_DB.Ombros[1], series: "4", reps: "12" },
      { name: EXERCISES_DB.Ombros[3], series: "3", reps: "15" }
    ],
    E: [
      { name: EXERCISES_DB["Bíceps e Tríceps"][0], series: "3", reps: "12" },
      { name: EXERCISES_DB["Bíceps e Tríceps"][2], series: "3", reps: "12" },
      { name: EXERCISES_DB["Bíceps e Tríceps"][3], series: "3", reps: "10" }
    ]
  };
  saveState();
  renderWorkouts();
});
document.getElementById("btn-clear-workouts").addEventListener("click", () => {
  state.workouts = { A: [], B: [], C: [], D: [], E: [] };
  saveState();
  renderWorkouts();
});
document.getElementById("btn-clear-calendar").addEventListener("click", () => {
  state.calendarMarks = {};
  saveState();
  renderCalendar();
});
// Inicialização
muscleSelect.value = state.selectedMuscle;
renderExercises();
renderWorkouts();
renderCalendar();
//esse2