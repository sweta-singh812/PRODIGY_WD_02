let [hours, minutes, seconds, centiseconds] = [0, 0, 0, 0];
let display = document.getElementById("display");
let timer = null;
let hourglass = document.querySelector(".hourglass");

function stopwatch() {
  centiseconds++;
  if (centiseconds === 100) {
    centiseconds = 0;
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
    }
  }

  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  let cs = centiseconds < 10 ? "0" + centiseconds : centiseconds;

  display.innerText = `${h}:${m}:${s}.${cs}`;
}

// Start Button
document.getElementById("start").addEventListener("click", () => {
  if (timer !== null) clearInterval(timer);
  timer = setInterval(stopwatch, 10);
  hourglass.classList.add("running");
});

// Pause Button
document.getElementById("pause").addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  hourglass.classList.remove("running");
});

// Reset Button
document.getElementById("reset").addEventListener("click", () => {
  clearInterval(timer);
  timer = null;
  [hours, minutes, seconds, centiseconds] = [0, 0, 0, 0];
  display.innerText = "00:00:00.00";
  document.getElementById("laps").innerHTML = "";
  hourglass.classList.remove("running");
});

// Lap Button
document.getElementById("lap").addEventListener("click", () => {
  if (hours === 0 && minutes === 0 && seconds === 0 && centiseconds === 0) return;
  let lapTime = display.innerText;
  let li = document.createElement("li");
  li.innerText = `Lap: ${lapTime}`;
  document.getElementById("laps").appendChild(li);
});

// Scroll to Top Button
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  scrollTopBtn.style.display = window.scrollY > 200 ? "block" : "none";
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});