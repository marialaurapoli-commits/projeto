function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}
let plants = [];
let clouds = [];
let rainDrops = [];
let obstacles = [];
let fertilizer = [];
let sunX = 700;
let sunY = 100;
let score = 0;
let timer = 60; // tempo em segundos
let lastTime = 0;

function setup() {
  createCanvas(800, 500);
  lastTime = millis();

  // Criar plantas
  for (let i = 0; i < 8; i++) {
    plants.push({
      x: 100 + i * 90,
      y: height - 50,
      size: random(20, 40),
      growth: 0,
      watered: false,
      sway: 0,
      healthy: true
    });
  }

  // Criar nuvens
  for (let i = 0; i < 3; i++) {
    clouds.push({
      x: random(0, width),
      y: random(50, 150),
      speed: random(0.3, 1)
    });
  }

  // Criar obstáculos
  for (let i = 0; i < 5; i++) {
    obstacles.push({
      x: random(80, width - 80),
      y: height - 50,
      size: random(15, 30)
    });
  }
}

function draw() {
  background(135, 206, 235); // Céu azul

  // Sol animado
  fill(255, 204, 0);
  noStroke();
  ellipse(sunX, sunY, 100, 100);
  sunX += sin(frameCount * 0.01) * 0.5;

  // Nuvens animadas
  fill(255);
  noStroke();
  for (let cloud of clouds) {
    ellipse(cloud.x, cloud.y, 80, 50);
    ellipse(cloud.x + 30, cloud.y + 10, 80, 50);
    cloud.x += cloud.speed;
    if (cloud.x > width + 50) cloud.x = -50;
  }

  // Chuva
  if (frameCount % 5 === 0) {
    rainDrops.push({ x: random(width), y: 0, speed: random(4, 8) });
  }

  for (let drop of rainDrops) {
    stroke(0, 0, 255);
    line(drop.x, drop.y, drop.x, drop.y + 10);
    drop.y += drop.speed;

    // Molhar plantas se cair sobre elas
    for (let plant of plants) {
      if (abs(drop.x - plant.x) < 20 && drop.y > plant.y - plant.growth - plant.size) {
        plant.watered = true;
      }
    }
  }

  rainDrops = rainDrops.filter(drop => drop.y < height);

  // Solo
  fill(139, 69, 19);
  rect(0, height - 50, width, 50);

  // Escudo proteção
  noFill();
  stroke(0, 150, 0);
  strokeWeight(4);
  rect(50, height - 200, 700, 150, 20);

  // Obstáculos
  fill(128);
  noStroke();
  for (let obs of obstacles) {
    ellipse(obs.x, obs.y - 10, obs.size, obs.size);
  }

  // Fertilizante
  fill(255, 165, 0);
  noStroke();
  for (let f of fertilizer) {
    ellipse(f.x, f.y, 15, 15);
    f.y -= 2; // sobe lentamente
  }
  fertilizer = fertilizer.filter(f => f.y > 0);

  // Desenhar plantas
  for (let plant of plants) {
    plant.sway = sin(frameCount * 0.05 + plant.x) * 5; // balançar
    fill(34, 139, 34);
    ellipse(plant.x + plant.sway, plant.y - plant.growth, plant.size, plant.size * 2);

    // Crescimento gradual se regada
    if (plant.watered && plant.growth < 60) {
      plant.growth += 0.3;
    }

    // Crescimento extra com fertilizante
    for (let f of fertilizer) {
      if (dist(f.x, f.y, plant.x, plant.y - plant.growth) < 20) {
        plant.growth += 0.5;
      }
    }

    // Reduz crescimento se atingir obstáculo
    for (let obs of obstacles) {
      if (dist(obs.x, obs.y, plant.x, plant.y - plant.growth) < 20) {
        plant.healthy = false;
      }
    }
  }

  // Pontuação
  score = plants.filter(p => p.growth > 30 && p.healthy).length;

  fill(0);
  textSize(20);
  text(`Pontuação: ${score}`, 20, 30);

  // Timer
  let currentTime = millis();
  if (currentTime - lastTime >= 1000 && timer > 0) {
    timer--;
    lastTime = currentTime;
  }
  text(`Tempo restante: ${timer}s`, 20, 60);

  // Mensagem tema
  textSize(24);
  text("Agro: Forte, Seguro e Sustentável 🌱", 200, 470);

  // Fim do jogo
  if (timer === 0) {
    noLoop();
    fill(255, 0, 0);
    textSize(32);
    textAlign(CENTER);
    text(`Tempo esgotado! Pontuação final: ${score}`, width/2, height/2);
  }
}

// Clique para regar ou adicionar fertilizante
function mousePressed() {
  for (let plant of plants) {
    let d = dist(mouseX, mouseY, plant.x, plant.y - plant.growth);
    if (d < 50) {
      plant.watered = true;
    }
  }

  // Aplicar fertilizante
  fertilizer.push({ x: mouseX, y: mouseY });
}