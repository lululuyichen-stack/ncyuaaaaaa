let score = 0;
let time = 0;
let timeA = null;

const target = document.getElementById("target");
const startB = document.getElementById("start");
const scoreE = document.getElementById("score");
const timeE = document.getElementById("time");

target.disabled = true;

startB.addEventListener("click", function () {
  clearInterval(timeA);

  score = 0;
  time = 0;
  target.disabled = false;
  startB.disabled = true;

  scoreE.textContent = score;
  timeE.textContent = time;

  timeA = setInterval(function () {
    time = time + 1;
    timeE.textContent = time;
  }, 1000);
});

target.addEventListener("click", function () {
  if (target.disabled) return;

  score = score + 1;
  scoreE.textContent = score;

  if (score == 30) {
    clearInterval(timeA);
    target.disabled = true;
    startB.disabled = false;
    alert("恭喜挑戰結束！花了 " + time + " 秒");
  }
});