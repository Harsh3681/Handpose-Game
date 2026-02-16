// hand-input.js — Dense concave thumb–index cradle with equal-distance bead sampling

async function initHandPose() {
  handPose = await ml5.handPose();
  video = createCapture(VIDEO);
  video.size(480, 360);
  video.hide();
  detectHands();
}

async function detectHands() {
  if (!handPose || !video) { requestAnimationFrame(detectHands); return; }
  try {
    const results = await handPose.detect(video.elt);
    hands = results || [];
  } catch (e) {
    console.error('handPose.detect error', e);
    hands = [];
  }
  requestAnimationFrame(detectHands);
}

function videoToCanvas(pt){
  const x = map(pt.x, 0, video.width, W, 0); // mirror
  const y = map(pt.y, 0, video.height, 0, H);
  return {x,y};
}

function lerpPt(a,b,t){ return { x: a.x + (b.x-a.x)*t, y: a.y + (b.y-a.y)*t }; }
function qbez(a, c, b, u){
  return {
    x: (1-u)*(1-u)*a.x + 2*(1-u)*u*c.x + u*u*b.x,
    y: (1-u)*(1-u)*a.y + 2*(1-u)*u*c.y + u*u*b.y,
  };
}

function buildConcavePolyline() {
  if (!hands || hands.length === 0) return null;
  const kps = hands[0].keypoints || hands[0].landmarks || [];
  if (!kps[4] || !kps[8]) return null;
  const tipT = videoToCanvas(kps[4]); // thumb tip
  const tipI = videoToCanvas(kps[8]); // index tip

  const tBaseSrc = kps[3] || kps[2] || kps[1] || kps[0];
  const iBaseSrc = kps[7] || kps[6] || kps[5] || kps[0];
  const baseT = videoToCanvas(tBaseSrc);
  const baseI = videoToCanvas(iBaseSrc);

  const dirT = { x: baseT.x - tipT.x, y: baseT.y - tipT.y };
  const dirI = { x: baseI.x - tipI.x, y: baseI.y - tipI.y };
  const lenT = Math.hypot(dirT.x, dirT.y) || 1;
  const lenI = Math.hypot(dirI.x, dirI.y) || 1;
  const nT = { x: dirT.x/lenT, y: dirT.y/lenT };
  const nI = { x: dirI.x/lenI, y: dirI.y/lenI };

  const sideDepth = 70;
  const jointT = { x: tipT.x + nT.x*sideDepth, y: tipT.y + nT.y*sideDepth };
  const jointI = { x: tipI.x + nI.x*sideDepth, y: tipI.y + nI.y*sideDepth };

  const wrist = videoToCanvas(kps[0]);
  const midKnuckle = videoToCanvas(kps[9] || wrist);
  const palmCenter = { x: (wrist.x + midKnuckle.x)/2, y: (wrist.y + midKnuckle.y)/2 };
  const midJI = { x: (jointT.x + jointI.x)/2, y: (jointT.y + jointI.y)/2 };
  let toPalm = { x: palmCenter.x - midJI.x, y: palmCenter.y - midJI.y };
  const toPalmLen = Math.hypot(toPalm.x, toPalm.y) || 1;
  toPalm = { x: toPalm.x/toPalmLen, y: toPalm.y/toPalmLen };
  const span = Math.hypot(jointI.x - jointT.x, jointI.y - jointT.y);
  const depth = Math.min(110, Math.max(48, span * 1.1));
  const ctrl = { x: midJI.x + toPalm.x * depth, y: midJI.y + toPalm.y * depth };

  const poly = [];
  const sideSamples = 20;
  for (let s=0; s<=sideSamples; s++){ poly.push( lerpPt(tipT, jointT, s/sideSamples) ); }
  const arcSamples = 80;
  for (let s=1; s<=arcSamples; s++){ poly.push( qbez(jointT, ctrl, jointI, s/arcSamples) ); }
  for (let s=1; s<=sideSamples; s++){ poly.push( lerpPt(jointI, tipI, s/sideSamples) ); }
  return poly;
}

// Equal-distance resampling (tight packing)
const BEAD_R = 14;
const PACK = 0.9; // 90% of diameter -> slight overlap
function resampleEqualDistance(poly) {
  const out = [];
  if (!poly || poly.length<2) return out;
  const step = (BEAD_R*2) * PACK;
  let last = poly[0]; out.push(last);
  let acc = 0;
  for (let i=1; i<poly.length; i++){
    let a = last, b = poly[i];
    let dx = b.x - a.x, dy = b.y - a.y;
    let dist = Math.hypot(dx, dy);
    let ux = dx/(dist||1), uy = dy/(dist||1);
    while (dist >= step - acc){
      const t = (step - acc)/dist;
      a = { x: a.x + ux*t*dist, y: a.y + uy*t*dist };
      out.push(a);
      dist -= (step - acc);
      acc = 0;
    }
    acc += dist;
    last = b;
  }
  return out;
}

function ensureCradleBodies(n){
  if (cradleBodies.length < n){
    for (let k=cradleBodies.length; k<n; k++){
      const b = Bodies.circle(-2000,-2000,BEAD_R,{
        isStatic:true, friction:0.85, restitution:0.05, label:'cradle'
      });
      cradleBodies.push(b);
      World.add(world, b);
    }
  } else if (cradleBodies.length > n){
    for (let k=n; k<cradleBodies.length; k++){
      Body.setPosition(cradleBodies[k], {x:-2000, y:-2000});
    }
  }
}

function updateCradle(){
  const poly = buildConcavePolyline();
  if (!poly) { 
    for (const b of cradleBodies) Body.setPosition(b, {x:-2000,y:-2000});
    return; 
  }
  const pts = resampleEqualDistance(poly);
  ensureCradleBodies(pts.length);
  for (let k=0; k<pts.length; k++){
    Body.setPosition(cradleBodies[k], pts[k]);
  }
}

function drawHandOverlay(){
  if (!video) return;
  push();
  translate(W,0); scale(-1,1); tint(255,120);
  image(video, 0, 0, W, H);
  pop();
  if (!showDebug) return;
  const poly = buildConcavePolyline();
  if (poly && poly.length){
    const pts = resampleEqualDistance(poly);
    push();
    for (let p of pts){
      stroke(0); strokeWeight(3); fill(255);
      circle(p.x, p.y, BEAD_R*2 - 2);
    }
    pop();
  }
}
