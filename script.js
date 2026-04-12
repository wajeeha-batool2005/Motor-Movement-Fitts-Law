let startTime = 0;
let lastPos = null;

let score = 0;
let clickCount = 0;

let totalTime = 0;
let totalDistance = 0;

let gameActive = false;

const experimentUI = document.getElementById("experimentUI");
const gameArea = document.getElementById("gameArea");

const timeEl = document.getElementById("time");
const distanceEl = document.getElementById("distance");
const idEl = document.getElementById("id");
const scoreEl = document.getElementById("score");

const tableBody = document.getElementById("tableBody");
const resultPanel = document.getElementById("resultPanel");

function startGame() {
  resetGame();
  experimentUI.classList.remove("hidden");
  resultPanel.classList.add("hidden");
  gameActive = true;
  gameArea.style.pointerEvents = "auto";
  gameArea.style.display = "block";


  spawnTarget();
}

function resetGame() {
  gameArea.innerHTML = "";
  tableBody.innerHTML = "";

  score = 0;
  clickCount = 0;
  totalTime = 0;
  totalDistance = 0;
  lastPos = null;

  updateUI(0, 0, 0);
}

function endGame() {
  gameActive = false;

  // 🚨 Disable interaction completely
  gameArea.innerHTML = "";
  gameArea.style.pointerEvents = "none";

  showResults();
}

function acknowledge() {
  resultPanel.classList.add("hidden");

  // show experiment again
  experimentUI.classList.remove("hidden");

  gameArea.style.display = "block";
  gameArea.style.pointerEvents = "auto";

  resetGame();
}

function spawnTarget() {
  if (!gameActive) return;

  const size = Math.floor(Math.random() * 50) + 20;

  const x = Math.random() * (gameArea.clientWidth - size);
  const y = Math.random() * (gameArea.clientHeight - size);

  const target = document.createElement("div");
  target.classList.add("target");

  target.style.width = size + "px";
  target.style.height = size + "px";
  target.style.left = x + "px";
  target.style.top = y + "px";

  target.onclick = () => {
    if (!gameActive) return;
    handleClick(x, y, size);
  };

  gameArea.innerHTML = "";
  gameArea.appendChild(target);

  startTime = Date.now();
}

function handleClick(x, y, size) {
  if (!gameActive) return;

  const now = Date.now();
  const timeTaken = now - startTime;

  let distance = 0;

  if (lastPos) {
    distance = Math.sqrt(
      Math.pow(x - lastPos.x, 2) +
      Math.pow(y - lastPos.y, 2)
    );
  }

  const ID = Math.log2(distance / size + 1);

  totalTime += timeTaken;
  totalDistance += distance;

  score++;
  clickCount++;

  updateUI(timeTaken, distance.toFixed(2), ID.toFixed(3));

  addRow(clickCount, timeTaken, distance.toFixed(2), size, ID.toFixed(3));

  lastPos = { x, y };

  spawnTarget();
}

function updateUI(time, distance, id) {
  timeEl.innerText = time;
  distanceEl.innerText = distance;
  idEl.innerText = id;
  scoreEl.innerText = score;
}

function addRow(i, time, dist, size, id) {
  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${i}</td>
    <td>${time}</td>
    <td>${dist}</td>
    <td>${size}</td>
    <td>${id}</td>
  `;

  tableBody.appendChild(row);
}

function showResults() {
  resultPanel.classList.remove("hidden");

  // hide full experiment screen
  experimentUI.classList.add("hidden");

  document.getElementById("totalTime").innerText = totalTime;
  document.getElementById("totalDistance").innerText = totalDistance.toFixed(2);
  document.getElementById("finalScore").innerText = score;

  gameArea.style.display = "none";
}