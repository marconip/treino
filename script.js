const EXERCISES_DB = {
  Peito: [
    "Peito: Supino reto (barra)",
    "Peito: Supino reto (halteres)",
    "Peito: Supino inclinado (barra)",
    "Peito: Supino inclinado (halteres)",
    "Peito: Crucifixo reto (halteres)",
    "Peito: Crucifixo inclinado (halteres)",
    "Peito: Crossover cima p/ baixo",
    "Peito: Crossover baixo p/ cima",
    "Peito: Pullover",
    "Peito: Voador"
  ],
  Costas: [
    "Costas: Puxada frontal aberta",
    "Costas: Serrote (halter)",
    "Costas: Pulldown na polia",
    "Costas: Remada baixa triângulo",
    "Costas: Remada articulada unilateral",
    "Costas: Remada máquina",
    "Costas: Barra fixa",
    "Costas: Lombar"
  ],
  Pernas: [
    "Pernas: Agachamento livre",
    "Pernas: Hack Machine",
    "Pernas: Leg press 45°",
    "Pernas: Leg press 90°",
    "Pernas: Extensora",
    "Pernas: Flexora",
    "Pernas: Abdutora",
    "Pernas: Adutora",
    "Pernas: Panturrilha",
    "Pernas: Sumô"
  ],
  Ombros: [
    "Ombros: Desenvolvimento (halteres)",
    "Ombros: Elevação lateral",
    "Ombros: Elevação frontal",
    "Ombros: Face pull",
    "Ombros: Crucifixo inverso",
    "Ombros: Elevação frontal (polia)",
    "Ombros: Remada alta Polia",
    "Ombros: Encolhimento ombro (halteres)"
  ],
  Bíceps: [
    "Bíceps: Rosca na polia",
    "Bíceps: Rosca na polia (corda)",
    "Bíceps: Rosca direta (barra)",
    "Bíceps: Rosca direta banco inclinado",
    "Bíceps: Rosca Scott (barra)",
    "Bíceps: Rosca Scott unilateral",
    "Bíceps: Rosca concentrada (halter)",
    "Bíceps: Rosca inversa (barra)",
    "Bíceps: Rosca martelo (halteres)"
  ],
  Tríceps: [
    "Tríceps: Corda na polia",
    "Tríceps: Pulley na polia",
    "Tríceps: Testa (barra)",
    "Tríceps: Testa (halteres)",
    "Tríceps: Testa na máquina",
    "Tríceps: Coice unilateral polia",
    "Tríceps: Barra paralelas",
    "Tríceps: Tríceps francês na polia (corda)",
    "Tríceps: Tríceps francês (halter)",
    "Tríceps: Tríceps francês Unilateral (halter)"
  ]
};

// Cole aqui o caminho (ex: "img/supino.jpg") ou URL da imagem/GIF de cada exercício
const EXERCISE_IMAGES = {
  // Peito
  "Peito: Supino reto (barra)": "./gifs/supino-reto.gif",
  "Peito: Supino reto (halteres)": "./gifs/supino-reto-halteres.gif",
  "Peito: Supino inclinado (barra)": "./gifs/supino-inclinado.gif",
  "Peito: Supino inclinado (halteres)": "./gifs/supino-inclinado-halteres.gif",
  "Peito: Crucifixo reto (halteres)": "./gifs/crucifixo-reto-halteres.gif",
  "Peito: Crucifixo inclinado (halteres)": "./gifs/crucifixo-inclinado-halteres.gif",
  "Peito: Crossover cima p/ baixo": "./gifs/crossover-cima-baixo.gif",
  "Peito: Crossover baixo p/ cima": "./gifs/crossover-baixo-cima.gif",
  "Peito: Pullover": "./gifs/pullover.gif",
  "Peito: Voador": "./gifs/voador.gif",

  // Costas
  "Costas: Puxada frontal aberta": "",
  "Costas: Serrote (halter)": "",
  "Costas: Pulldown na polia": "",
  "Costas: Remada baixa triângulo": "",
  "Costas: Remada articulada unilateral": "",
  "Costas: Remada máquina": "",
  "Costas: Barra fixa": "",
  "Costas: Lombar": "",

  // Pernas
  "Pernas: Agachamento livre": "",
  "Pernas: Hack Machine": "",
  "Pernas: Leg press 45°": "",
  "Pernas: Leg press 90°": "",
  "Pernas: Extensora": "",
  "Pernas: Flexora": "",
  "Pernas: Abdutora": "",
  "Pernas: Adutora": "",
  "Pernas: Panturrilha": "",
  "Pernas: Sumô": "",

  // Ombros
  "Ombros: Desenvolvimento (halteres)": "",
  "Ombros: Elevação lateral": "",
  "Ombros: Elevação frontal": "",
  "Ombros: Face pull": "",
  "Ombros: Crucifixo inverso": "",
  "Ombros: Elevação frontal (polia)": "",
  "Ombros: Remada alta Polia": "",
  "Ombros: Encolhimento ombro (halteres)": "",

  // Bíceps
  "Bíceps: Rosca na polia": "",
  "Bíceps: Rosca na polia (corda)": "",
  "Bíceps: Rosca direta (barra)": "",
  "Bíceps: Rosca direta banco inclinado": "",
  "Bíceps: Rosca Scott (barra)": "",
  "Bíceps: Rosca Scott unilateral": "",
  "Bíceps: Rosca concentrada (halter)": "",
  "Bíceps: Rosca inversa (barra)": "",
  "Bíceps: Rosca martelo (halteres)": "",

  //Tríceps
  "Tríceps: Corda na polia": "",
  "Tríceps: Pulley na polia": "",
  "Tríceps: Testa (barra)": "",
  "Tríceps: Testa (halteres)": "",
  "Tríceps: Testa na máquina": "",
  "Tríceps: Coice unilateral polia": "",
  "Tríceps: Barra paralelas": "",
  "Tríceps: Tríceps francês na polia (corda)": "",
  "Tríceps: Tríceps francês (halter)": "",
  "Tríceps: Tríceps francês Unilateral (halter)": "",
};

const LETTERS = ["A", "B", "C", "D", "E"];
const LETTER_COLORS = {
  A: "#478dff",
  B: "#5fff8c",
  C: "#fdd663",
  D: "#ff796d",
  E: "#c583ff"
};

const MONTH_NAMES = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

const MAX_EXERCISES = 40;

// Chaves separadas no localStorage
const STORAGE_KEYS = {
  FICHA: "treinoFichaState",
  CALENDAR: "treinoCalendarState"
};

// Migração automática caso ainda exista a chave antiga única ("treinoAppState")
(function migrateLegacyStorage() {
  const legacyRaw = localStorage.getItem("treinoAppState");
  if (legacyRaw) {
    try {
      const legacy = JSON.parse(legacyRaw);
      if (!localStorage.getItem(STORAGE_KEYS.FICHA)) {
        localStorage.setItem(
          STORAGE_KEYS.FICHA,
          JSON.stringify({
            selectedMuscle: legacy.selectedMuscle || "Peito",
            targetWorkout: legacy.targetWorkout || "A",
            workouts: legacy.workouts || { A: [], B: [], C: [], D: [], E: [] },
            savedMyWorkout: legacy.savedMyWorkout !== undefined ? legacy.savedMyWorkout : null
          })
        );
      }
      if (!localStorage.getItem(STORAGE_KEYS.CALENDAR)) {
        localStorage.setItem(
          STORAGE_KEYS.CALENDAR,
          JSON.stringify({
            activeCalendarLetter: legacy.activeCalendarLetter || "A",
            calendarMarks: legacy.calendarMarks || {}
          })
        );
      }
    } catch (e) {
      console.error("Erro ao migrar dados antigos:", e);
    }
  }
})();

// Carrega os dois estados de forma independente
const savedFicha = JSON.parse(localStorage.getItem(STORAGE_KEYS.FICHA)) || {};
const savedCalendar = JSON.parse(localStorage.getItem(STORAGE_KEYS.CALENDAR)) || {};

let state = {
  // Dados da Ficha Semanal
  selectedMuscle: savedFicha.selectedMuscle || "Peito",
  targetWorkout: savedFicha.targetWorkout || "A",
  workouts: savedFicha.workouts || { A: [], B: [], C: [], D: [], E: [] },
  savedMyWorkout: savedFicha.savedMyWorkout !== undefined ? savedFicha.savedMyWorkout : null,

  // Dados do Calendário
  activeCalendarLetter: savedCalendar.activeCalendarLetter || "A",
  calendarMarks: savedCalendar.calendarMarks || {}
};

// Funções de salvamento independentes
function saveFichaState() {
  localStorage.setItem(
    STORAGE_KEYS.FICHA,
    JSON.stringify({
      selectedMuscle: state.selectedMuscle,
      targetWorkout: state.targetWorkout,
      workouts: state.workouts,
      savedMyWorkout: state.savedMyWorkout
    })
  );
}

function saveCalendarState() {
  localStorage.setItem(
    STORAGE_KEYS.CALENDAR,
    JSON.stringify({
      activeCalendarLetter: state.activeCalendarLetter,
      calendarMarks: state.calendarMarks
    })
  );
}

// Mantém compatibilidade caso alguma parte ainda chame saveState()
function saveState() {
  saveFichaState();
  saveCalendarState();
}


function getCalendarEntry(dateKey) {
  const raw = state.calendarMarks[dateKey];
  if (!raw) return null;

  if (typeof raw === "string") {
    const frozen = {
      letter: raw,
      exercises: JSON.parse(JSON.stringify(state.workouts[raw] || []))
    };
    state.calendarMarks[dateKey] = frozen;
    saveState();
    return frozen;
  }

  return {
    letter: raw.letter,
    exercises: Array.isArray(raw.exercises) ? raw.exercises : []
  };
}

// Compara os exercícios salvos no dia do calendário com os exercícios atuais da ficha semanal
function hasWorkoutChanged(savedExercises, currentExercises) {
  const normalize = (list) =>
    (list || []).map((ex) => ({
      name: ex.name || "",
      series: String(ex.series || "").trim(),
      reps: String(ex.reps || "").trim()
    }));

  return JSON.stringify(normalize(savedExercises)) !== JSON.stringify(normalize(currentExercises));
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

// 1. Renderiza exercícios do grupo muscular e desabilita apenas os já adicionados no treino destino
function renderExercises() {
  const list = EXERCISES_DB[state.selectedMuscle] || [];
  const currentWorkoutList = state.workouts[state.targetWorkout] || [];
  exerciseGrid.innerHTML = "";

  list.forEach((exerciseName) => {
    const displayName = exerciseName.replace(`${state.selectedMuscle}: `, "");
    const inTargetWorkout = currentWorkoutList.some((item) => item.name === exerciseName);
    const isInactive = inTargetWorkout;

    const card = document.createElement("div");
    card.className = `exercise-card ${isInactive ? "disabled" : ""}`;
    card.title = inTargetWorkout
      ? `Já adicionado ao Treino ${state.targetWorkout}`
      : `Adicionar ao Treino ${state.targetWorkout}`;

    card.innerHTML = `
      <div class="exercise-card-top">
        <div class="exercise-name">${displayName}</div>
        <div class="exercise-card-actions">
          <span class="add-icon adicionado">${isInactive ? "<i class='bi bi-check-square-fill'></i>" : "<i class='bi bi-plus-square'></i>"}</span>
          <a href="javascript:void(0)" class="add-icon" title="Ver imagem do exercício" onclick="openExerciseImage('${exerciseName}', event)"><i class='bi bi-image'></i></a>
        </div>
      </div>
    `;

    if (!isInactive) {
      card.addEventListener("click", () => addExerciseToWorkout(exerciseName));
    }

    exerciseGrid.appendChild(card);
  });
}


function getTotalExercisesCount() {
  return LETTERS.reduce((sum, l) => sum + state.workouts[l].length, 0);
}

function addExerciseToWorkout(exerciseName) {
  const alreadyExists = state.workouts[state.targetWorkout].some(
    (item) => item.name === exerciseName
  );
  if (alreadyExists) return;

  if (getTotalExercisesCount() >= MAX_EXERCISES) {
    alert("Limite máximo de 40 exercícios na ficha semanal atingido!");
    return;
  }

  state.workouts[state.targetWorkout].push({
    name: exerciseName,
    series: "",
    reps: ""
  });
  saveState();
  renderExercises();
  renderWorkouts();
  renderCalendar();
}

function updateSaveButtonState() {
  const btnSaveWorkout = document.getElementById("btn-save-workout");
  const btnSuggest = document.getElementById("btn-suggest");

  const hasExercisesOnScreen = getTotalExercisesCount() > 0;
  const hasSavedWorkout = state.savedMyWorkout !== null;
  const isDifferentFromSaved =
    !hasSavedWorkout ||
    JSON.stringify(state.workouts) !== JSON.stringify(state.savedMyWorkout);

  // Botão "Salvar Treino" / "Salvar Novo Treino"
  if (btnSaveWorkout) {
    btnSaveWorkout.disabled = !(hasExercisesOnScreen && isDifferentFromSaved);

    const label =
      hasSavedWorkout && hasExercisesOnScreen && isDifferentFromSaved
        ? "Salvar Novo Treino"
        : "Salvar Treino";

    btnSaveWorkout.innerHTML = `<i class="bi bi-bookmark-check"></i> ${label}`;
  }

  // Botão "Meu Treino": só aparece se há um treino salvo E a ficha atual é diferente dele
  if (btnSuggest) {
    if (hasSavedWorkout && isDifferentFromSaved) {
      btnSuggest.classList.remove("hidden");
      btnSuggest.textContent = "Carregar Meu Treino Salvo";
    } else {
      btnSuggest.classList.add("hidden");
    }
  }
}


function updateExerciseField(letter, index, field, value) {
  if (state.workouts[letter] && state.workouts[letter][index]) {
    state.workouts[letter][index][field] = value;
    saveState();
    updateSaveButtonState();
    updateAgendaPanel(viewYear, viewMonth, selectedCalendarDay);
  }
}

function removeExerciseFromWorkout(letter, index, event) {
  if (event) event.stopPropagation();
  state.workouts[letter].splice(index, 1);

  saveState();
  renderExercises();
  renderWorkouts();
  renderCalendar();
}

// 2. Renderiza cards da Ficha Semanal (A - E) com campos de Séries e Repetições
// Seleciona a letra na Ficha Semanal sem perder o foco ao digitar em Séries/Reps
function selectTargetWorkoutFromInput(letter) {
  if (state.targetWorkout === letter) return;

  state.targetWorkout = letter;
  saveState();
  targetWorkoutSelect.value = letter;
  renderExercises();

  document.querySelectorAll(".workout-box").forEach((box) => {
    const isCurrent = box.getAttribute("data-letter") === letter;
    box.classList.toggle("active", isCurrent);

    const emptyMsg = box.querySelector(".workout-empty-msg");
    if (emptyMsg) {
      emptyMsg.textContent = isCurrent
        ? "Clique em um exercício acima"
        : "Clique para selecionar";
    }
  });
}

// 2. Renderiza cards da Ficha Semanal (A - E) com campos de Séries e Repetições
function renderWorkouts() {
  const total = getTotalExercisesCount();
  const uniqueSheetExercises = new Set(
    LETTERS.flatMap((letter) => (state.workouts[letter] || []).map((item) => item.name))
  ).size;

  totalExercisesBadge.textContent = `Exercícios ${total} de ${MAX_EXERCISES} e Diferentes ${uniqueSheetExercises}`;
  targetWorkoutSelect.value = state.targetWorkout;

  const btnSuggest = document.getElementById("btn-suggest");
  const hasSavedWorkout = state.savedMyWorkout !== null;

  updateSaveButtonState();

  workoutsGrid.innerHTML = "";


  LETTERS.forEach((letter) => {
    const list = state.workouts[letter];
    const isActive = state.targetWorkout === letter;

    const box = document.createElement("div");
    box.className = `workout-box ${isActive ? "active" : ""}`;
    box.setAttribute("data-letter", letter);
    box.addEventListener("click", () => {
      state.targetWorkout = letter;
      saveState();
      renderExercises();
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
              <div class="input-field-group" onclick="selectTargetWorkoutFromInput('${letter}')">
                <label>Séries</label>
                <input type="text" inputmode="numeric" placeholder="Ex: 4" value="${item.series || ""}" 
                  onfocus="selectTargetWorkoutFromInput('${letter}')"
                  oninput="updateExerciseField('${letter}', ${idx}, 'series', this.value)" />
              </div>
              <div class="input-field-group" onclick="selectTargetWorkoutFromInput('${letter}')">
                <label>Reps</label>
                <input type="text" inputmode="numeric" placeholder="Ex: 12" value="${item.reps || ""}" 
                  onfocus="selectTargetWorkoutFromInput('${letter}')"
                  oninput="updateExerciseField('${letter}', ${idx}, 'reps', this.value)" />
              </div>
            </div>
            <button type="button" class="img-zoom" title="Ver imagem" onclick="openExerciseImage('${item.name}', event)">Ver imagem</button>
          </li>
        `
        )
        .join("");
      bodyHTML = `<ul class="workout-list">${items}</ul>`;
    }

    box.innerHTML = `
      <div class="workout-box-header">
        <div class="workout-title-wrap">
          <span class="letter-pill" data-letter="${letter}">${letter}</span>
          <span>Treino ${letter}</span>
        </div>
        <span class="workout-count">${list.length}</span>
      </div>
      ${bodyHTML}
    `;

    workoutsGrid.appendChild(box);
  });
}


// abrir e fechar o modal
function openExerciseImage(exerciseName, event) {
  if (event) event.stopPropagation();

  const modal = document.getElementById("image-modal");
  const titleEl = document.getElementById("modal-exercise-title");
  const imgEl = document.getElementById("modal-exercise-img");
  const noImgMsg = document.getElementById("modal-no-image-msg");

  const imgSrc = EXERCISE_IMAGES[exerciseName] || "";

  titleEl.textContent = exerciseName;

  if (imgSrc.trim() !== "") {
    imgEl.src = imgSrc;
    imgEl.classList.remove("hidden");
    noImgMsg.classList.add("hidden");
  } else {
    imgEl.src = "";
    imgEl.classList.add("hidden");
    noImgMsg.classList.remove("hidden");
  }

  modal.classList.remove("hidden");
}

function closeImageModal() {
  const modal = document.getElementById("image-modal");
  if (modal) modal.classList.add("hidden");
}


// 3. Renderiza Calendário dinâmico conforme data atual
const SHORT_MONTH_NAMES = [
  "JAN.", "FEV.", "MAR.", "ABR.", "MAI.", "JUN.",
  "JUL.", "AGO.", "SET.", "OUT.", "NOV.", "DEZ."
];

const LOWER_MONTH_NAMES = [
  "Jan.", "Fev.", "Mar.", "Abr.", "Mai.", "Jun.",
  "Jul.", "Ago.", "Set.", "Out.", "Nov.", "Dez."
];

const SHORT_WEEKDAYS = ["DOM.", "SEG.", "TER.", "QUA.", "QUI.", "SEX.", "SÁB."];

// Controle de navegação de mês/ano e dia selecionado
const initialNow = new Date();
let viewYear = initialNow.getFullYear();
let viewMonth = initialNow.getMonth();
let selectedCalendarDay = initialNow.getDate();

// 3. Renderiza Calendário estilo App Dark
function renderCalendar() {
  const now = new Date();
  const realTodayYear = now.getFullYear();
  const realTodayMonth = now.getMonth();
  const realTodayDay = now.getDate();

  const startDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
  const prevMonthTotalDays = new Date(viewYear, viewMonth, 0).getDate();

  // Garante que o dia selecionado exista no mês navegado (ex: 31 -> 30 ou 28)
  if (selectedCalendarDay > totalDays) {
    selectedCalendarDay = totalDays;
  }

  // Atualiza título do mês (mostra ano junto se for diferente do ano atual)
  if (calendarMonthTitle) {
    const yearSuffix = viewYear !== realTodayYear ? ` ${viewYear}` : "";
    calendarMonthTitle.textContent = `${SHORT_MONTH_NAMES[viewMonth]}${yearSuffix}`;
  }

  // Botão quadrado com o número do dia atual (volta para hoje ao clicar)
  const todayPill = document.querySelector("#cal-today-pill span");
  if (todayPill) {
    todayPill.textContent = realTodayDay + " Hoje";
    todayPill.onclick = () => {
      viewYear = realTodayYear;
      viewMonth = realTodayMonth;
      selectedCalendarDay = realTodayDay;
      renderCalendar();
    };
  }

  // Setas < e > para navegar entre meses
  const btnPrevMonth = document.getElementById("btn-prev-month");
  const btnNextMonth = document.getElementById("btn-next-month");

  if (btnPrevMonth) {
    btnPrevMonth.onclick = () => {
      viewMonth--;
      if (viewMonth < 0) {
        viewMonth = 11;
        viewYear--;
      }
      renderCalendar();
    };
  }

  if (btnNextMonth) {
    btnNextMonth.onclick = () => {
      viewMonth++;
      if (viewMonth > 11) {
        viewMonth = 0;
        viewYear++;
      }
      renderCalendar();
    };
  }

  // Atualiza botões pílula A, B, C, D, E
  document.querySelectorAll(".cal-pill").forEach((btn) => {
    const letter = btn.getAttribute("data-letter");
    btn.classList.toggle("active", letter === state.activeCalendarLetter);
    btn.onclick = () => {
      state.activeCalendarLetter = letter;
      saveState();
      renderCalendar();
    };
  });

  const monthPrefix = `${viewYear}-${viewMonth}-`;
  const counts = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  let completedCount = 0;

  Object.keys(state.calendarMarks).forEach((key) => {
    if (key.startsWith(monthPrefix)) {
      const entry = getCalendarEntry(key);
      if (entry && counts[entry.letter] !== undefined) {
        counts[entry.letter]++;
        completedCount++;
      }
    }
  });

  completedDaysBadge.textContent = `${completedCount} concluídos`;

  letterCounters.innerHTML = LETTERS.map(
    (l) => `
    <div class="counter-item">
      <span class="dot" style="background-color: ${LETTER_COLORS[l]}"></span>
      <span class="dot-text" style="color: ${LETTER_COLORS[l]}">${l}:${counts[l]}</span>
    </div>
  `
  ).join("");

  calendarDaysGrid.innerHTML = "";

  // Dias finais do mês anterior
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    const prevDayNum = prevMonthTotalDays - i;
    const cell = document.createElement("div");
    cell.className = "day-cell other-month";
    cell.innerHTML = `<span class="day-number">${prevDayNum}</span>`;
    calendarDaysGrid.appendChild(cell);
  }

  // Dias do mês exibido
  for (let day = 1; day <= totalDays; day++) {
    const dateKey = `${monthPrefix}${day}`;
    const entry = getCalendarEntry(dateKey);
    const assignedLetter = entry ? entry.letter : null;
    const isToday =
      viewYear === realTodayYear &&
      viewMonth === realTodayMonth &&
      day === realTodayDay;
    const isSelected = day === selectedCalendarDay;
    const dayOfWeek = new Date(viewYear, viewMonth, day).getDay();
    const isSunday = dayOfWeek === 0;

    const cell = document.createElement("div");
    cell.className = [
      "day-cell",
      isToday ? "today" : "",
      isSelected ? "selected-day" : "",
      isSunday ? "is-sunday" : ""
    ].filter(Boolean).join(" ");

    // Clique APENAS seleciona o dia para visualizar (não altera marcação)
    cell.addEventListener("click", () => {
      selectedCalendarDay = day;
      renderCalendar();
    });

    let eventBarHTML = "";
    if (assignedLetter) {
      const color = LETTER_COLORS[assignedLetter];
      eventBarHTML = `
        <div class="workout-event-bar" style="background-color: ${color};" title="Treino ${assignedLetter}"></div>
        <div class="workout-event-tint" style="background-color: ${color};"></div>
      `;
    }

    cell.innerHTML = `
      <span class="day-number">${day}</span>
      ${eventBarHTML}
    `;

    calendarDaysGrid.appendChild(cell);
  }

  // Completa a grade com os primeiros dias do próximo mês
  const totalCellsRendered = startDayOfWeek + totalDays;
  const remainingCells = totalCellsRendered <= 35 ? 35 - totalCellsRendered : 42 - totalCellsRendered;
  for (let nextDay = 1; nextDay <= remainingCells; nextDay++) {
    const cell = document.createElement("div");
    cell.className = "day-cell other-month";
    cell.innerHTML = `<span class="day-number">${nextDay}</span>`;
    calendarDaysGrid.appendChild(cell);
  }

  // Atualiza o painel inferior com os detalhes e exercícios do dia selecionado
  updateAgendaPanel(viewYear, viewMonth, selectedCalendarDay);
}

function updateAgendaPanel(year, month, day) {
  const dateObj = new Date(year, month, day);
  const weekdayStr = SHORT_WEEKDAYS[dateObj.getDay()];
  const dateKey = `${year}-${month}-${day}`;
  const entry = getCalendarEntry(dateKey);
  const assignedLetter = entry ? entry.letter : null;
  const agendaDayNum = document.getElementById("agenda-day-num");
  const agendaWeekdayStr = document.getElementById("agenda-weekday-str");
  const agendaEventContainer = document.getElementById("agenda-event-container");
  const bottomBarText = document.getElementById("bottom-bar-text");
  const bottomBarIcon = document.getElementById("bottom-bar-icon");
  const btnQuickToggle = document.getElementById("btn-quick-toggle-day");
  const btnSyncWorkout = document.getElementById("btn-sync-day-workout");

  if (agendaDayNum) agendaDayNum.textContent = day;
  if (agendaWeekdayStr) agendaWeekdayStr.textContent = weekdayStr;

  if (agendaEventContainer) {
    if (entry) {
      const color = LETTER_COLORS[assignedLetter];
      const exercises = entry.exercises;

      let eventTitle = `Treino ${assignedLetter} concluído`;
      let exercisesHTML = "";

      if (exercises.length > 0) {
        const listItems = exercises
          .map((ex) => {
            const seriesText = ex.series ? `${ex.series}x` : "";
            const repsText = ex.reps ? `${ex.reps}` : "";
            const meta = seriesText || repsText ? `${seriesText}${repsText}` : "Séries vazias";
            return `
              <li>
                <span>${ex.name}</span>
                <span class="agenda-ex-meta">${meta}</span>
              </li>
            `;
          })
          .join("");
        exercisesHTML = `<ul class="agenda-exercise-list">${listItems}</ul>`;
      } else {
        eventTitle = `Treino ${assignedLetter} vazio`;
        exercisesHTML = `<span class="agenda-event-sub">Nenhum exercício cadastrado na ficha do Treino ${assignedLetter}.</span>`;
      }

      agendaEventContainer.innerHTML = `
        <div class="agenda-event-item">
          <span class="agenda-event-time">Exercícios:<br>${String(exercises.length).padStart(2, "0")}</span>
          <div class="agenda-event-pill-bar" style="background-color: ${color};"></div>
          <div class="agenda-event-info" style="flex: 1;">
            <span class="agenda-event-title">${eventTitle}</span>
            ${exercisesHTML}
          </div>
        </div>
      `;
    } else {
      agendaEventContainer.innerHTML = `
        <div class="agenda-empty-text">Nenhum treino registrado neste dia.</div>
      `;
    }
  }

  // Botão inferior: adiciona, troca ou remove o treino ativo no dia selecionado
  if (bottomBarText && btnQuickToggle) {
    const isSameWorkout = assignedLetter === state.activeCalendarLetter;

    if (isSameWorkout) {
      bottomBarText.textContent = `Remover Treino ${assignedLetter} em ${day} de ${LOWER_MONTH_NAMES[month]}`;
      if (bottomBarIcon) {
        bottomBarIcon.innerHTML = "<i class='bi bi-trash3'></i>";
        bottomBarIcon.classList.remove("icon-swap", "icon-add");
        bottomBarIcon.classList.add("icon-trash");
      }

      // Verifica se a ficha semanal da mesma letra foi modificada
      const currentSheetExercises = state.workouts[assignedLetter] || [];
      const isModified = hasWorkoutChanged(entry.exercises, currentSheetExercises);

      if (btnSyncWorkout) {
        if (isModified) {
          btnSyncWorkout.classList.remove("hidden");
          btnSyncWorkout.style.color = LETTER_COLORS[assignedLetter];
          btnSyncWorkout.title = `Atualizar Treino ${assignedLetter} de ${day} de ${LOWER_MONTH_NAMES[month]} com a ficha atual`;
          btnSyncWorkout.onclick = () => {
            state.calendarMarks[dateKey] = {
              letter: assignedLetter,
              exercises: JSON.parse(JSON.stringify(currentSheetExercises))
            };
            saveState();
            renderCalendar();
          };
        } else {
          btnSyncWorkout.classList.add("hidden");
        }
      }
    } else {
      if (btnSyncWorkout) {
        btnSyncWorkout.classList.add("hidden");
      }

      if (assignedLetter) {
        bottomBarText.textContent = `Trocar para Treino ${state.activeCalendarLetter} em ${day} de ${LOWER_MONTH_NAMES[month]}`;
        if (bottomBarIcon) {
          bottomBarIcon.innerHTML = "<i class='bi bi-arrow-repeat'></i>";
          bottomBarIcon.classList.remove("icon-trash", "icon-add");
          bottomBarIcon.classList.add("icon-swap");
        }
      } else {
        bottomBarText.textContent = `Adicionar Treino ${state.activeCalendarLetter} em ${day} de ${LOWER_MONTH_NAMES[month]}`;
        if (bottomBarIcon) {
          bottomBarIcon.textContent = "✚";
          bottomBarIcon.classList.remove("icon-trash", "icon-swap");
          bottomBarIcon.classList.add("icon-add");
        }
      }
    }

    btnQuickToggle.onclick = () => {
      const currentEntry = getCalendarEntry(dateKey);
      if (currentEntry && currentEntry.letter === state.activeCalendarLetter) {
        delete state.calendarMarks[dateKey];
      } else {
        state.calendarMarks[dateKey] = {
          letter: state.activeCalendarLetter,
          exercises: JSON.parse(JSON.stringify(state.workouts[state.activeCalendarLetter] || []))
        };
      }
      saveState();
      renderCalendar();
    };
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
  renderExercises();
  renderWorkouts();
});

// SALVAR MEU TREINO
document.getElementById("btn-save-workout").addEventListener("click", () => {
  if (getTotalExercisesCount() === 0) return;

  state.savedMyWorkout = JSON.parse(JSON.stringify(state.workouts));
  saveState();
  renderWorkouts();

  openInfoModal(
    "Treino salvo com sucesso!",
    "Sua ficha semanal (exercícios, séries e repetições) foi salva. Você pode carregá-la a qualquer momento clicando em \"Carregar Meu Treino Salvo\"."
  );
});

// CARREGAR MEU TREINO SALVO
document.getElementById("btn-suggest").addEventListener("click", () => {
  if (!state.savedMyWorkout) return;

  state.workouts = JSON.parse(JSON.stringify(state.savedMyWorkout));
  saveState();
  renderExercises();
  renderWorkouts();
  renderCalendar();

  openInfoModal(
    "Seu Treino foi carregado!",
    "As mudanças anteriores foram substituídas pelo treino que estava salvo na ficha."
  );
});


// Controle do Modal de Confirmação
const confirmModal = document.getElementById("confirm-modal");
const confirmModalTitle = document.getElementById("confirm-modal-title");
const confirmModalMessage = document.getElementById("confirm-modal-message");
const btnCancelConfirm = document.getElementById("btn-cancel-confirm");
const btnAcceptConfirm = document.getElementById("btn-accept-confirm");

let pendingClearAction = null;

function openConfirmModal(title, message, onConfirm) {
  confirmModalTitle.textContent = title;
  confirmModalMessage.textContent = message;
  pendingClearAction = onConfirm;
  confirmModal.classList.remove("hidden");
}

function closeConfirmModal() {
  confirmModal.classList.add("hidden");
  pendingClearAction = null;
}

btnCancelConfirm.addEventListener("click", closeConfirmModal);

btnAcceptConfirm.addEventListener("click", () => {
  if (typeof pendingClearAction === "function") {
    pendingClearAction();
  }
  closeConfirmModal();
});

function openInfoModal(title, message) {
  const modal = document.getElementById("info-modal");
  const titleEl = document.getElementById("info-modal-title");
  const msgEl = document.getElementById("info-modal-message");
  if (title && titleEl) titleEl.textContent = title;
  if (msgEl) {
    msgEl.textContent = message || "";
    msgEl.style.display = message ? "block" : "none";
  }
  if (modal) modal.classList.remove("hidden");
}


function closeInfoModal() {
  const modal = document.getElementById("info-modal");
  if (modal) modal.classList.add("hidden");
}

// Fecha qualquer modal aberto ao pressionar a tecla ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeConfirmModal();
    closeImageModal();
    closeInfoModal();
  }
});


// Botão "Limpar Tudo" da Ficha Semanal
document.getElementById("btn-clear-workouts").addEventListener("click", () => {
  openConfirmModal(
    "Limpar toda a ficha semanal?",
    "Tem certeza que deseja apagar os exercícios da tela? Seu último \"Meu Treino\" salvo continuará guardado e poderá ser restaurado.",
    () => {
      state.workouts = { A: [], B: [], C: [], D: [], E: [] };
      saveFichaState();
      renderExercises();
      renderWorkouts();
      renderCalendar();
    }
  );
});

// Botão "Limpar Tudo" do Calendário
document.getElementById("btn-clear-calendar").addEventListener("click", () => {
  openConfirmModal(
    "Limpar histórico do calendário?",
    "Tem certeza que deseja remover todas as marcações de treinos concluídos do calendário? Essa ação apagará seu histórico salvo e não pode ser desfeita.",
    () => {
      state.calendarMarks = {};
      saveCalendarState();
      renderCalendar();
    }
  );
});


// Função auxiliar que carrega o jsPDF automaticamente se não estiver carregado
function loadJsPdfLibrary() {
  return new Promise((resolve, reject) => {
    if (window.jspdf && window.jspdf.jsPDF) {
      resolve(window.jspdf.jsPDF);
      return;
    }

    const cdnUrls = [
      "https://cloudflare.com",
      "https://jsdelivr.net"
    ];

    let index = 0;

    function tryNext() {
      if (index >= cdnUrls.length) {
        reject(new Error("Não foi possível carregar o jsPDF."));
        return;
      }

      const script = document.createElement("script");
      script.src = cdnUrls[index];
      script.onload = () => {
        if (window.jspdf && window.jspdf.jsPDF) {
          resolve(window.jspdf.jsPDF);
        } else {
          index++;
          tryNext();
        }
      };
      script.onerror = () => {
        index++;
        tryNext();
      };
      document.head.appendChild(script);
    }

    tryNext();
  });
}

// Botão "Baixar treino" (exporta a ficha semanal A-E e o resumo do mês em PDF Preto e Branco)
const btnDownloadWorkout = document.getElementById("btn-download-workout");
if (btnDownloadWorkout) {
  btnDownloadWorkout.addEventListener("click", async () => {
    const originalHTML = btnDownloadWorkout.innerHTML;
    btnDownloadWorkout.disabled = true;
    btnDownloadWorkout.innerHTML = `<i class="bi bi-hourglass-split"></i> Gerando PDF...`;

    try {
      const jsPDF = await loadJsPdfLibrary();
      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 15;
      let y = 20;

      // ==========================================
      // CABEÇALHO PRINCIPAL (PRETO E BRANCO)
      // ==========================================
      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.setTextColor(0, 0, 0);
      doc.text("FICHA DE TREINO SEMANAL", margin, y);

      y += 6;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(70, 70, 70);
      const todayStr = new Date().toLocaleDateString("pt-BR");
      doc.text(`Gerado em ${todayStr}`, margin, y);

      y += 4;
      doc.setDrawColor(0, 0, 0);
      doc.setLineWidth(0.5);
      doc.line(margin, y, pageWidth - margin, y);
      y += 10;

      // ==========================================
      // PARTE 1: FICHA SEMANAL (TREINOS A - E)
      // ==========================================
      LETTERS.forEach((letter) => {
        const list = state.workouts[letter] || [];

        if (y > pageHeight - 30) {
          doc.addPage();
          y = 20;
        }

        // Faixa de título em preto sólido com texto branco
        doc.setFillColor(20, 20, 20);
        doc.roundedRect(margin, y - 5, pageWidth - margin * 2, 8, 1, 1, "F");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.setTextColor(255, 255, 255);
        doc.text(`TREINO ${letter}`, margin + 3, y + 0.5);

        y += 8;

        if (list.length === 0) {
          doc.setFont("helvetica", "italic");
          doc.setFontSize(10);
          doc.setTextColor(90, 90, 90);
          doc.text("Nenhum exercício cadastrado.", margin + 2, y);
          y += 9;
        } else {
          list.forEach((ex, index) => {
            if (y > pageHeight - 16) {
              doc.addPage();
              y = 20;
            }

            const series = ex.series ? `${ex.series} séries` : "Séries não definidas";
            const reps = ex.reps ? `${ex.reps} reps` : "Reps não definidas";
            const metaText = `${series} x ${reps}`;

            doc.setFont("helvetica", "normal");
            doc.setFontSize(10.5);
            doc.setTextColor(0, 0, 0);
            doc.text(`${index + 1}. ${ex.name}`, margin + 2, y);

            doc.setFont("helvetica", "bold");
            doc.setFontSize(9.5);
            doc.setTextColor(50, 50, 50);
            doc.text(metaText, pageWidth - margin - 2, y, { align: "right" });

            doc.setDrawColor(215, 215, 215);
            doc.setLineWidth(0.2);
            doc.line(margin + 2, y + 1.8, pageWidth - margin - 2, y + 1.8);

            y += 7;
          });
          y += 4;
        }
      });

      // ==========================================
      // PARTE 2: RESUMO DO CALENDÁRIO DO MÊS
      // ==========================================
      const monthPrefix = `${viewYear}-${viewMonth}-`;
      const counts = { A: 0, B: 0, C: 0, D: 0, E: 0 };
      const completedDays = [];
      const uniqueExercises = new Set();

      Object.keys(state.calendarMarks).forEach((key) => {
        if (key.startsWith(monthPrefix)) {
          const entry = getCalendarEntry(key);
          const dayNum = parseInt(key.split("-")[2], 10);
          if (entry && counts[entry.letter] !== undefined && !isNaN(dayNum)) {
            counts[entry.letter]++;
            const dayExercises = Array.isArray(entry.exercises) ? entry.exercises : [];

            dayExercises.forEach((ex) => {
              if (ex && ex.name) {
                uniqueExercises.add(ex.name);
              }
            });

            completedDays.push({
              day: dayNum,
              letter: entry.letter,
              exercisesCount: dayExercises.length
            });
          }
        }
      });

      // Ordena os dias treinados em ordem cronológica (1 a 31)
      completedDays.sort((a, b) => a.day - b.day);

      if (y > pageHeight - 48) {
        doc.addPage();
        y = 20;
      } else {
        y += 4;
      }

      // Cabeçalho da seção de Resumo do Mês
      const monthLabel = `${MONTH_NAMES[viewMonth].toUpperCase()} DE ${viewYear}`;
      doc.setFillColor(20, 20, 20);
      doc.roundedRect(margin, y - 5, pageWidth - margin * 2, 8.5, 1, 1, "F");

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(255, 255, 255);
      doc.text(`RESUMO DO CALENDÁRIO — ${monthLabel}`, margin + 3, y + 0.5);

      y += 9;

      // Linha de totais gerais e por letra (A, B, C, D, E)
      const breakdownStr = LETTERS.map((l) => `Treino ${l}: ${counts[l]}`).join("   |   ");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);
      doc.text(
        `Total de treinos concluídos no mês: ${completedDays.length}   |   Exercícios diferentes: ${uniqueExercises.size}`,
        margin + 2,
        y
      );


      y += 5.5;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(50, 50, 50);
      doc.text(breakdownStr, margin + 2, y);

      y += 7;

      // Lista dos dias treinados no mês exibido no calendário
      if (completedDays.length === 0) {
        doc.setFont("helvetica", "italic");
        doc.setFontSize(10);
        doc.setTextColor(90, 90, 90);
        doc.text("Nenhum treino registrado neste mês.", margin + 2, y);
      } else {
        completedDays.forEach((item) => {
          if (y > pageHeight - 16) {
            doc.addPage();
            y = 20;
          }

          const dateObj = new Date(viewYear, viewMonth, item.day);
          const weekdayStr = SHORT_WEEKDAYS[dateObj.getDay()];
          const dayFormatted = String(item.day).padStart(2, "0");
          const monthFormatted = String(viewMonth + 1).padStart(2, "0");
          const exCountText =
            item.exercisesCount > 0
              ? `(${item.exercisesCount} exercício${item.exercisesCount > 1 ? "s" : ""})`
              : "(Treino vazio)";

          doc.setFont("helvetica", "normal");
          doc.setFontSize(10);
          doc.setTextColor(0, 0, 0);
          doc.text(`Dia ${dayFormatted}/${monthFormatted} (${weekdayStr})`, margin + 2, y);

          doc.setFont("helvetica", "bold");
          doc.setFontSize(10);
          doc.setTextColor(30, 30, 30);
          doc.text(`Treino ${item.letter} ${exCountText}`, pageWidth - margin - 2, y, {
            align: "right"
          });

          doc.setDrawColor(215, 215, 215);
          doc.setLineWidth(0.2);
          doc.line(margin + 2, y + 1.8, pageWidth - margin - 2, y + 1.8);

          y += 6.8;
        });
      }

      doc.save("ficha-de-treino.pdf");
    } catch (error) {
      alert("Não foi possível gerar o PDF automaticamente. Tente recarregar a página.");
    } finally {
      btnDownloadWorkout.disabled = false;
      btnDownloadWorkout.innerHTML = originalHTML;
    }
  });
}

// Atualiza automaticamente o ano no footer
const anoAutoEl = document.querySelector(".ano-auto");
if (anoAutoEl) {
  anoAutoEl.textContent = new Date().getFullYear();
}


// Inicialização
muscleSelect.value = state.selectedMuscle;
renderExercises();
renderWorkouts();
renderCalendar();

// ==========================================
// CONTROLE DO MENU FIXO INFERIOR
// ==========================================
const navDownloadBtn = document.getElementById("nav-download-btn");
if (navDownloadBtn && btnDownloadWorkout) {
  navDownloadBtn.addEventListener("click", () => {
    btnDownloadWorkout.click();
  });
}

const navLinks = document.querySelectorAll(".bottom-nav-item[data-target]");
const trackedSections = ["sec-treinos", "sec-ficha", "sec-calendario"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function updateActiveBottomNav() {
  let currentId = "sec-treinos";
  const scrollPosition = window.scrollY + window.innerHeight * 0.35;

  trackedSections.forEach((sec) => {
    if (sec.offsetTop <= scrollPosition) {
      currentId = sec.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-target") === currentId);
  });
}

window.addEventListener("scroll", updateActiveBottomNav, { passive: true });
updateActiveBottomNav();