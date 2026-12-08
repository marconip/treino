const EXERCISES_DB = {
  Peito: [
    { name: "Supino reto com barra", sets: "4 × 10" },
    { name: "Supino inclinado com halteres", sets: "4 × 10" },
    { name: "Supino declinado", sets: "3 × 12" },
    { name: "Crucifixo reto com halteres", sets: "3 × 12" },
    { name: "Peck deck", sets: "3 × 15" },
    { name: "Cross over polia alta", sets: "4 × 12" },
    { name: "Flexão de braço", sets: "3 × 15" },
    { name: "Supino na máquina articulada", sets: "3 × 12" }
  ],
  Costas: [
    { name: "Puxada frontal aberta", sets: "4 × 10" },
    { name: "Remada curvada com barra", sets: "4 × 10" },
    { name: "Remada baixa triângulo", sets: "3 × 12" },
    { name: "Serrote com halter", sets: "3 × 12" },
    { name: "Pulldown na polia", sets: "3 × 15" },
    { name: "Barra fixa", sets: "3 × 8" }
  ],
  Pernas: [
    { name: "Agachamento livre", sets: "4 × 10" },
    { name: "Leg press 45°", sets: "4 × 12" },
    { name: "Cadeira extensora", sets: "3 × 15" },
    { name: "Mesa flexora", sets: "3 × 12" },
    { name: "Stiff com barra", sets: "4 × 10" },
    { name: "Panturrilha em pé", sets: "4 × 15" }
  ],
  Ombros: [
    { name: "Desenvolvimento com halteres", sets: "4 × 10" },
    { name: "Elevação lateral", sets: "4 × 12" },
    { name: "Elevação frontal", sets: "3 × 12" },
    { name: "Crucifixo inverso", sets: "3 × 15" }
  ],
  "Bíceps e Tríceps": [
    { name: "Rosca direta com barra", sets: "3 × 12" },
    { name: "Rosca alternada", sets: "3 × 12" },
    { name: "Tríceps corda na polia", sets: "3 × 12" },
    { name: "Tríceps testa", sets: "3 × 10" }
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

const MAX_EXERCISES = 25;

// Estado da aplicação (carrega do localStorage se existir)
let state = JSON.parse(localStorage.getItem("treinoAppState")) || {
  selectedMuscle: "Peito",
  targetWorkout: "A",
  workouts: { A: [], B: [], C: [], D: [], E: [] },
  activeCalendarLetter: "A",
  calendarMarks: {} // ex: { 7: "A", 9: "B" }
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

// 1. Renderiza exercícios do grupo muscular
function renderExercises() {
  const list = EXERCISES_DB[state.selectedMuscle] || [];
  exerciseGrid.innerHTML = "";

  list.forEach((ex) => {
    const card = document.createElement("div");
    card.className = "exercise-card";
    card.innerHTML = `
      <div class="exercise-card-top">
        <div class="exercise-name">${ex.name}</div>
        <span class="add-icon">⊕</span>
      </div>
      <div class="exercise-meta">${ex.sets}</div>
    `;
    card.addEventListener("click", () => addExerciseToWorkout(ex));
    exerciseGrid.appendChild(card);
  });
}

function getTotalExercisesCount() {
  return LETTERS.reduce((sum, l) => sum + state.workouts[l].length, 0);
}

function addExerciseToWorkout(exercise) {
  if (getTotalExercisesCount() >= MAX_EXERCISES) {
    alert("Limite máximo de 25 exercícios na ficha semanal atingido!");
    return;
  }
  state.workouts[state.targetWorkout].push({ ...exercise });
  saveState();
  renderWorkouts();
}

function removeExerciseFromWorkout(letter, index, event) {
  event.stopPropagation();
  state.workouts[letter].splice(index, 1);
  saveState();
  renderWorkouts();
}

// 2. Renderiza cards da Ficha Semanal (A - E)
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
          <li class="workout-item">
            <div>${item.name} <span>${item.sets}</span></div>
            <button class="remove-ex-btn" title="Remover" onclick="removeExerciseFromWorkout('${letter}', ${idx}, event)">✕</button>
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

// 3. Renderiza Calendário de Dezembro de 2026
function renderCalendar() {
  calendarLetterSelect.value = state.activeCalendarLetter;
  activeLetterLabel.textContent = `Treino ${state.activeCalendarLetter}`;
  activeLetterLabel.style.color = LETTER_COLORS[state.activeCalendarLetter];

  // Contadores por letra e total de dias concluídos
  const counts = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  const markedDays = Object.values(state.calendarMarks);
  markedDays.forEach((l) => {
    if (counts[l] !== undefined) counts[l]++;
  });

  completedDaysBadge.textContent = `${markedDays.length} dias concluídos`;

  letterCounters.innerHTML = LETTERS.map(
    (l) => `
    <div class="counter-item">
      <span class="dot" style="background-color: ${LETTER_COLORS[l]}"></span>
      <span>${l}: ${counts[l]}</span>
    </div>
  `
  ).join("");

  // Dezembro de 2026 começa numa Terça-feira (índice 2: Dom=0, Seg=1, Ter=2) e tem 31 dias
  const startDayOfWeek = 2;
  const totalDays = 31;
  const todayDay = 7; // Destaque visual igual à imagem

  calendarDaysGrid.innerHTML = "";

  // Células vazias antes do dia 1
  for (let i = 0; i < startDayOfWeek; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.className = "day-cell empty";
    calendarDaysGrid.appendChild(emptyCell);
  }

  // Dias 1 a 31
  for (let day = 1; day <= totalDays; day++) {
    const assignedLetter = state.calendarMarks[day] || null;
    const cell = document.createElement("div");
    cell.className = `day-cell ${day === todayDay ? "today" : ""}`;

    // Clique na célula alterna a letra ativa no dia
    cell.addEventListener("click", () => {
      if (state.calendarMarks[day] === state.activeCalendarLetter) {
        delete state.calendarMarks[day];
      } else {
        state.calendarMarks[day] = state.activeCalendarLetter;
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
        ${day === todayDay ? '<span class="today-dot"></span>' : ""}
      </div>
      <div class="day-letters">${lettersRow}</div>
    `;

    // Seletor rápido direto nas letras A B C D E dentro da célula
    cell.querySelectorAll(".mini-letter").forEach((span) => {
      span.addEventListener("click", (e) => {
        e.stopPropagation();
        const clickedLetter = span.getAttribute("data-letter");
        if (state.calendarMarks[day] === clickedLetter) {
          delete state.calendarMarks[day];
        } else {
          state.calendarMarks[day] = clickedLetter;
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
    A: [EXERCISES_DB.Peito[0], EXERCISES_DB.Peito[1], EXERCISES_DB.Peito[4]],
    B: [EXERCISES_DB.Costas[0], EXERCISES_DB.Costas[1], EXERCISES_DB.Costas[2]],
    C: [EXERCISES_DB.Pernas[0], EXERCISES_DB.Pernas[1], EXERCISES_DB.Pernas[2]],
    D: [EXERCISES_DB.Ombros[0], EXERCISES_DB.Ombros[1], EXERCISES_DB.Ombros[3]],
    E: [
      EXERCISES_DB["Bíceps e Tríceps"][0],
      EXERCISES_DB["Bíceps e Tríceps"][2],
      EXERCISES_DB["Bíceps e Tríceps"][3]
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
//eeesssee