// sketch.js — p5 loop with substepping and dense concave cradle update
function setup() {
  const c = createCanvas(W, H);
  c.parent('wrap');
  frameRate(60);

  const tEl = document.getElementById('targetVal');
  const mEl = document.getElementById('missVal');
  if (tEl) tEl.textContent = targetBalls;
  if (mEl) mEl.textContent = maxMissed;

  initEngine();
  buildBoundaries();
  buildTank();
  setupCollisions();

  initHandPose().then(() => console.log('HandPose ready'));

  document.getElementById('btnStart').onclick = () => { 
    if (!running) startGame();
    const card = document.getElementById('rulesCard'); if (card) card.style.display = 'none';
  };
  document.getElementById('btnPause').onclick = () => { paused = !paused; };
  document.getElementById('btnRestart').onclick = () => restartGame();
  document.getElementById('dbg').onchange = (e) => showDebug = e.target.checked;
}

function startGame(){
  running = true; paused = false; gameOver = false; didWin = false;
  score = 0; missed = 0; inTank = 0;
  balls.forEach(b => World.remove(world, b));
  balls = [];
}

function restartGame(){ 
  const card = document.getElementById('rulesCard'); if (card) card.style.display = '';
  startGame(); 
}

function draw() {
  background(14, 15, 18);
  updateStats();

  drawHandOverlay();

  if (running && !paused && !gameOver) {
    Engine.update(engine, 1000/120);
    Engine.update(engine, 1000/120);

    updateCradle();

    if (frameCount % 36 === 0) spawnBall();
  }

  drawBalls();
  drawTank();

  // Bead bodies visible
  push();
  stroke(0); strokeWeight(3); fill(255);
  cradleBodies.forEach(b => circle(b.position.x, b.position.y, 28)); // 2*BEAD_R
  pop();

  if (!running) drawIntro();
  if (gameOver) drawGameOver();
}

function drawIntro(){
  push(); textAlign(CENTER, CENTER); noStroke(); fill(230); textSize(26);
  text('Dense Concave Thumb–Index Cradle', width/2, height/2 - 28);
  fill(190); textSize(16);
  text('Click Start, allow camera. Use your thumb + index to form a concave cradle and guide multicolor balls into the tank.\nReach ' + targetBalls + ' balls to win. Miss > ' + maxMissed + ' to lose.', width/2, height/2 + 16);
  pop();
}

function drawGameOver(){
  push(); textAlign(CENTER, CENTER); noStroke(); fill(230); textSize(30);
  text(didWin ? 'You Win! 🎉' : 'Game Over ❌', width/2, height/2 - 10);
  fill(190); textSize(16); text('Press Restart to play again', width/2, height/2 + 26);
  pop();
}
