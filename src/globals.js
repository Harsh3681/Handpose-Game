// globals.js — shared state
const { Engine, World, Bodies, Body, Composite, Composites, Constraint, Events, Vector } = Matter;

var W = 960, H = 600;
var engine, world;

// Game state
var balls = [];
var score = 0, missed = 0, inTank = 0;
var running = false, paused = false, gameOver = false, didWin = false;

// Win/Lose
var targetBalls = 15;  // win when inTank >= targetBalls
var maxMissed   = 8;   // lose when missed > maxMissed

// HandPose state
var video, handPose, hands = [];
var showDebug = true;

// Dynamic cradle (we size per frame)
var cradleBodies = [];
var CRADLE_COUNT = 0;

// Tank + Miss sensors
var tankBodies = [];
var tankSensor;
var missSensor;

// HUD
function updateStats(){
  const el = document.getElementById('stats');
  const status = gameOver ? (didWin ? ' | ✅ You Win!' : ' | ❌ You Lose') : (paused ? ' | Paused' : '');
  if (el) el.textContent = `Score: ${score} | Missed: ${missed}/${maxMissed} | In Tank: ${inTank}/${targetBalls}${status}`;
}
