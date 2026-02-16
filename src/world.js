// world.js — Matter setup: boundaries, open-top tank, balls, collisions + miss sensor
function initEngine() {
  engine = Engine.create();
  world = engine.world;
  world.gravity.y = 0.95;
  engine.positionIterations = 10;
  engine.velocityIterations = 10;
}

function buildBoundaries() {
  const ground = Bodies.rectangle(W/2, H + 30, W, 60, { isStatic: true, label:'ground' });
  const leftWall = Bodies.rectangle(-30, H/2, 60, H, { isStatic: true, label:'wall' });
  const rightWall = Bodies.rectangle(W + 30, H/2, 60, H, { isStatic: true, label:'wall' });
  World.add(world, [ground, leftWall, rightWall]);

  // Bottom miss sensor
  missSensor = Bodies.rectangle(W/2, H + 8, W * 1.2, 16, { isStatic: true, isSensor: true, label: 'missSensor' });
  World.add(world, missSensor);
}

function buildTank() {
  const tankWidth = 240, tankHeight = 190;
  const x = W - tankWidth/2 - 26;
  const y = H - tankHeight/2 - 12;

  const wallT = 12;
  const left = Bodies.rectangle(x - tankWidth/2, y - wallT/2, wallT, tankHeight, { isStatic:true, label:'tankWall' });
  const bottom = Bodies.rectangle(x, y + tankHeight/2 - wallT/2, tankWidth, wallT, { isStatic:true, label:'tankWall' });
  const right = Bodies.rectangle(x + tankWidth/2 - wallT/2, y - wallT/2, wallT, tankHeight, { isStatic:true, label:'tankWall' });

  tankSensor = Bodies.rectangle(x, y + tankHeight/2 - 40, tankWidth - 2*wallT, tankHeight/2, {
    isStatic: true, isSensor: true, label: 'tankSensor'
  });

  tankBodies = [left, bottom, right, tankSensor];
  World.add(world, tankBodies);
}

function randColor() {
  const palette = [[255,99,132],[54,162,235],[255,206,86],[75,192,192],[153,102,255],[255,159,64]];
  return palette[Math.floor(Math.random()*palette.length)];
}

function spawnBall() {
  const r = random(12, 18); // slightly smaller now for dense chain
  const x = random(60, W - 340);
  const y = -30;
  const color = randColor();
  const ball = Bodies.circle(x, y, r, { 
    restitution: 0.26, friction: 0.45, frictionAir: 0.006, density: 0.0024, label: 'ball'
  });
  ball.renderColor = color;
  balls.push(ball);
  World.add(world, ball);
}

function removeBall(b) {
  World.remove(world, b);
  const i = balls.indexOf(b);
  if (i >= 0) balls.splice(i, 1);
}

function capVelocity(body, max=13) {
  const v = body.velocity;
  const speed = Math.hypot(v.x, v.y);
  if (speed > max) {
    Body.setVelocity(body, { x: v.x * max / speed, y: v.y * max / speed });
  }
}

function setupCollisions() {
  Events.on(engine, 'collisionStart', (evt) => {
    evt.pairs.forEach(p => {
      const A = p.bodyA, B = p.bodyB;
      const labels = [A.label, B.label];
      if (labels.includes('ball') && labels.includes('tankSensor')) {
        const ball = (A.label === 'ball' ? A : B);
        inTank++; score += 5; removeBall(ball);
        if (inTank >= targetBalls) { gameOver = true; didWin = true; running = false; }
      }
      if (labels.includes('ball') && labels.includes('missSensor')) {
        const ball = (A.label === 'ball' ? A : B);
        missed++; removeBall(ball);
        if (missed > maxMissed) { gameOver = true; didWin = false; running = false; }
      }
    });
  });
}

function drawTank() {
  push();
  noFill(); stroke(200); strokeWeight(6);
  const tankWidth = 240, tankHeight = 190;
  const x = W - tankWidth/2 - 26;
  const y = H - tankHeight/2 - 12;
  line(x - tankWidth/2, y - tankHeight/2, x - tankWidth/2, y + tankHeight/2);
  line(x + tankWidth/2, y - tankHeight/2, x + tankWidth/2, y + tankHeight/2);
  line(x - tankWidth/2, y + tankHeight/2, x + tankWidth/2, y + tankHeight/2);
  pop();

  const maxLevel = tankHeight - 16;
  const level = constrain((inTank/targetBalls) * maxLevel, 0, maxLevel);
  push();
  noStroke(); fill(80, 150, 255, 140);
  rectMode(CENTER);
  rect(x, y + (tankHeight/2 - level/2) - 8, tankWidth - 24, level, 8);
  pop();
}

function drawBalls() {
  balls.forEach(b => {
    capVelocity(b, 13);
    push();
    noStroke(); fill(b.renderColor ? b.renderColor : 255);
    translate(b.position.x, b.position.y);
    rotate(b.angle);
    circle(0, 0, b.circleRadius * 2);
    pop();
  });
}
