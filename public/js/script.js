let startTime = 0;
  let elapsed = 0;
  let interval = null;
  let isRunning = false;
  let lapCount = 0;

  const display = document.getElementById("display");
  const startBtn = document.getElementById("startBtn");
  const lapsList = document.getElementById("laps");

  function formatTime(ms) {
    let hours = Math.floor(ms / 3600000);
    let minutes = Math.floor((ms % 3600000) / 60000);
    let seconds = Math.floor((ms % 60000) / 1000);
    let milliseconds = ms % 1000;

    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${padMs(milliseconds)}`;
  }

  function pad(num) {
    return num.toString().padStart(2, "0");
  }

  function padMs(num) {
    return num.toString().padStart(3, "0");
  }

  function update() {
    const now = Date.now();
    const diff = elapsed + (now - startTime);
    display.textContent = formatTime(diff);
  }

  function toggleStartPause() {
    if (!isRunning) {
      startTime = Date.now();

      interval = setInterval(update, 10);

      startBtn.textContent = "Pause";
      startBtn.style.background = "#ffc107";
      isRunning = true;
    } else {
      clearInterval(interval);
      elapsed += Date.now() - startTime;

      startBtn.textContent = "Resume";
      startBtn.style.background = "#00c9a7";
      isRunning = false;
    }
  }

  function reset() {
    clearInterval(interval);
    startTime = 0;
    elapsed = 0;
    isRunning = false;
    lapCount = 0;

    display.textContent = "00:00:00:000";
    lapsList.innerHTML = "";

    startBtn.textContent = "Start";
    startBtn.style.background = "#00c9a7";
  }

  function addLap() {
    if (!isRunning) return;

    lapCount++;
    const li = document.createElement("li");
    li.textContent = `Lap ${lapCount} - ${display.textContent}`;
    lapsList.prepend(li);
  }

  startBtn.onclick = toggleStartPause;
  document.getElementById("resetBtn").onclick = reset;
  document.getElementById("lapBtn").onclick = addLap;