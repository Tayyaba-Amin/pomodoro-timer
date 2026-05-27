const timerDisplay = document.getElementById("timer");
const modeDisplay = document.getElementById("mode");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");
const resetBtn = document.getElementById("resetBtn");

const focusInput = document.getElementById("focusInput");
const breakInput = document.getElementById("breakInput");

const historyList = document.getElementById("historyList");

const alarmSound = document.getElementById("alarmSound");

let timer;

let isRunning = false;

let mode = "focus";

let focusMinutes = Number(focusInput.value);
let breakMinutes = Number(breakInput.value);

let timeLeft = focusMinutes * 60;

let history = [];

loadHistory();

updateDisplay();


// BUTTON EVENTS

startBtn.addEventListener("click", startTimer);

pauseBtn.addEventListener("click", pauseTimer);

resumeBtn.addEventListener("click", resumeTimer);

resetBtn.addEventListener("click", resetTimer);


// INPUT EVENTS

focusInput.addEventListener("change", () => {

  focusMinutes = Number(focusInput.value);

  if (mode === "focus") {
    resetTimer();
  }

});

breakInput.addEventListener("change", () => {

  breakMinutes = Number(breakInput.value);

  if (mode === "break") {
    resetTimer();
  }

});


// START TIMER

function startTimer() {

  if (isRunning) return;

  isRunning = true;

  timer = setInterval(() => {

    timeLeft--;

    updateDisplay();

    if (timeLeft <= 0) {

      clearInterval(timer);

      // PLAY SOUND

      alarmSound.currentTime = 0;

      alarmSound.play().catch(err => {
        console.log("Audio error:", err);
      });

      // WAIT BEFORE SWITCHING

      setTimeout(() => {

        if (mode === "focus") {

          saveSession();

          mode = "break";

          document.body.classList.add("break-mode");

          modeDisplay.textContent = "Break Mode";

          timeLeft = breakMinutes * 60;

        } else {

          mode = "focus";

          document.body.classList.remove("break-mode");

          modeDisplay.textContent = "Focus Mode";

          timeLeft = focusMinutes * 60;
        }

        updateDisplay();

        isRunning = false;

        startTimer();

      }, 1000);
    }

  }, 1000);
}


// PAUSE TIMER

function pauseTimer() {

  clearInterval(timer);

  isRunning = false;

  document.body.classList.add("paused");
}


// RESUME TIMER

function resumeTimer() {

  document.body.classList.remove("paused");

  startTimer();
}


// RESET TIMER

function resetTimer() {

  clearInterval(timer);

  isRunning = false;

  document.body.classList.remove("paused");

  if (mode === "focus") {

    timeLeft = focusMinutes * 60;

  } else {

    timeLeft = breakMinutes * 60;
  }

  updateDisplay();
}


// UPDATE DISPLAY

function updateDisplay() {

  const minutes = Math.floor(timeLeft / 60);

  const seconds = timeLeft % 60;

  timerDisplay.textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}


// SAVE SESSION

function saveSession() {

  const now = new Date();

  const session = {

    duration: `${focusMinutes}:00 focus`,

    time: now.toLocaleTimeString([], {
      hour: "numeric",
      minute: "2-digit"
    })

  };

  history.push(session);

  localStorage.setItem("pomodoroHistory", JSON.stringify({

    date: new Date().toDateString(),

    sessions: history

  }));

  renderHistory();
}


// LOAD HISTORY

function loadHistory() {

  const saved = JSON.parse(localStorage.getItem("pomodoroHistory"));

  const today = new Date().toDateString();

  if (saved && saved.date === today) {

    history = saved.sessions;

  } else {

    localStorage.removeItem("pomodoroHistory");

    history = [];
  }

  renderHistory();
}


// RENDER HISTORY

function renderHistory() {

  historyList.innerHTML = "";

  history.forEach(session => {

    const li = document.createElement("li");

    li.textContent =
      `✓ ${session.duration} — ${session.time}`;

    historyList.appendChild(li);

  });
}