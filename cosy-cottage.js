const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const player = {
  x: 480,
  y: 285,
  speed: 3,
  direction: "down"
};

const keys = {};

window.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();

  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) {
    event.preventDefault();
  }

  keys[key] = true;
});

window.addEventListener("keyup", (event) => {
  keys[event.key.toLowerCase()] = false;
});

function drawTree(x, y) {
  ctx.fillStyle = "#806044";
  ctx.fillRect(x - 7, y + 12, 14, 28);

  ctx.fillStyle = "#718B63";
  ctx.beginPath();
  ctx.arc(x, y, 27, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#91A77C";
  ctx.beginPath();
  ctx.arc(x - 9, y - 8, 16, 0, Math.PI * 2);
  ctx.fill();
}

function drawHouse(x, y, color, name) {
  // House walls
  ctx.fillStyle = "#F4E5C9";
  ctx.fillRect(x, y + 35, 110, 75);

  // Roof
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 12, y + 40);
  ctx.lineTo(x + 55, y - 5);
  ctx.lineTo(x + 122, y + 40);
  ctx.closePath();
  ctx.fill();

  // Door
  ctx.fillStyle = "#927052";
  ctx.fillRect(x + 43, y + 70, 25, 40);

  // Windows
  ctx.fillStyle = "#A8C7C9";
  ctx.fillRect(x + 10, y + 52, 23, 23);
  ctx.fillRect(x + 77, y + 52, 23, 23);

  // Sign
  ctx.fillStyle = "#FFF8E9";
  ctx.fillRect(x + 10, y + 115, 90, 23);

  ctx.fillStyle = "#71543F";
  ctx.font = "bold 13px Nunito";
  ctx.textAlign = "center";
  ctx.fillText(name, x + 55, y + 131);
}

function drawFlowers(x, y) {
  const colors = ["#D99AAB", "#E9C66E", "#B9A0CE"];

  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.arc(x + i * 17, y + (i % 2) * 8, 6, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawVillage() {
  // Grass
  ctx.fillStyle = "#B6C99A";
  ctx.fillRect(0, 0, 960, 560);

  // Little grass details
  ctx.fillStyle = "#A3B987";

  for (let i = 0; i < 100; i++) {
    const x = (i * 137) % 960;
    const y = (i * 83) % 560;
    ctx.fillRect(x, y, 3, 3);
  }

  // Winding village paths
  ctx.fillStyle = "#E8D4B3";

  ctx.beginPath();
  ctx.moveTo(420, 0);
  ctx.lineTo(545, 0);
  ctx.lineTo(545, 560);
  ctx.lineTo(420, 560);
  ctx.closePath();
  ctx.fill();

  ctx.fillRect(0, 255, 960, 95);

  // Pond
  ctx.fillStyle = "#8FBCC0";
  ctx.beginPath();
  ctx.ellipse(130, 430, 95, 65, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#D5E8DC";
  ctx.beginPath();
  ctx.ellipse(100, 415, 25, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Houses and shop
  drawHouse(120, 105, "#B87965", "My Cottage");
  drawHouse(690, 100, "#9AAB86", "Village Shop");
  drawHouse(700, 385, "#C5A36E", "Flower Shop");

  // Trees
  drawTree(65, 90);
  drawTree(310, 120);
  drawTree(620, 80);
  drawTree(865, 180);
  drawTree(70, 300);
  drawTree(315, 450);
  drawTree(860, 460);

  // Flower gardens
  drawFlowers(270, 205);
  drawFlowers(600, 190);
  drawFlowers(770, 300);
  drawFlowers(180, 370);

  // Welcome sign
  ctx.fillStyle = "#F8EAD4";
  ctx.fillRect(425, 30, 110, 35);

  ctx.fillStyle = "#71543F";
  ctx.font = "bold 13px Nunito";
  ctx.textAlign = "center";
  ctx.fillText("Welcome!", 480, 53);
}

function drawPlayer() {
  // Neutral character design
  ctx.fillStyle = "#71543F";
  ctx.beginPath();
  ctx.arc(player.x, player.y - 12, 13, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#E8C8AC";
  ctx.beginPath();
  ctx.arc(player.x, player.y - 12, 10, 0, Math.PI * 2);
  ctx.fill();

  // Outfit
  ctx.fillStyle = "#B78EAA";
  ctx.beginPath();
  ctx.roundRect(player.x - 12, player.y, 24, 25, 7);
  ctx.fill();

  // Feet
  ctx.fillStyle = "#71543F";
  ctx.fillRect(player.x - 9, player.y + 22, 7, 6);
  ctx.fillRect(player.x + 3, player.y + 22, 7, 6);
}

function movePlayer() {
  let dx = 0;
  let dy = 0;

  if (keys["arrowleft"] || keys["a"]) dx -= 1;
  if (keys["arrowright"] || keys["d"]) dx += 1;
  if (keys["arrowup"] || keys["w"]) dy -= 1;
  if (keys["arrowdown"] || keys["s"]) dy += 1;

  if (dx !== 0 && dy !== 0) {
    dx *= 0.707;
    dy *= 0.707;
  }

  player.x += dx * player.speed;
  player.y += dy * player.speed;

  player.x = Math.max(20, Math.min(940, player.x));
  player.y = Math.max(25, Math.min(525, player.y));
}

function gameLoop() {
  movePlayer();

  drawVillage();
  drawPlayer();

  requestAnimationFrame(gameLoop);
}

gameLoop();

console.log("Welcome to Cosy Cottage!");
