let jug1 = 0, jug2 = 0;
let cap1 = 4, cap2 = 3, target = 2;
let moves = 0, time = 0, timer;
let score = 0;

const colors = ["cyan", "lime", "orange", "pink", "yellow", "violet"];

function randomColor() {
  return colors[Math.floor(Math.random() * colors.length)];
}

// ---------------- START GAME ----------------
function startGame() {
  cap1 = +document.getElementById("cap1").value;
  cap2 = +document.getElementById("cap2").value;
  target = +document.getElementById("target").value;

  jug1 = jug2 = moves = time = score = 0;
  clearInterval(timer);

  timer = setInterval(() => {
    time++;
    updateInfo();
  }, 1000);

  update();
}

function updateInfo() {
  score = Math.max(0, 1000 - (moves * 10 + time * 5));
  document.getElementById("info").innerText =
    `⏱ Time: ${time} sec | 🔢 Moves: ${moves} | ⭐ Score: ${score}`;
}

// ---------------- UI UPDATE ----------------
function update(c1="cyan", c2="cyan") {
  document.getElementById("state").innerText =
    `Jug1: ${jug1}/${cap1} | Jug2: ${jug2}/${cap2} | Target: ${target}`;

  water1.style.height = (jug1 / cap1) * 100 + "%";
  water2.style.height = (jug2 / cap2) * 100 + "%";
  water1.style.background = c1;
  water2.style.background = c2;

  if (jug1 === target || jug2 === target) {
    clearInterval(timer);
    setTimeout(() => alert("🎉 Target achieved!"), 200);
  }
}

// ---------------- PLAYER ACTIONS ----------------
function action(fn) {
  fn();
  moves++;
  updateInfo();
}

function fill1(){ action(()=> jug1 = cap1); update(randomColor(),"cyan"); }
function fill2(){ action(()=> jug2 = cap2); update("cyan",randomColor()); }
function empty1(){ action(()=> jug1 = 0); update(); }
function empty2(){ action(()=> jug2 = 0); update(); }

function pour12(){
  action(()=>{
    let m = Math.min(jug1, cap2 - jug2);
    jug1 -= m; jug2 += m;
  });
  update(randomColor(), randomColor());
}

function pour21(){
  action(()=>{
    let m = Math.min(jug2, cap1 - jug1);
    jug2 -= m; jug1 += m;
  });
  update(randomColor(), randomColor());
}

// ---------------- BFS AI SOLVER ----------------
function solveAI() {
  let queue = [[0,0,[]]];
  let visited = new Set();

  while (queue.length) {
    let [a,b,path] = queue.shift();
    if (a === target || b === target) {
      playSolution(path);
      return;
    }

    let states = [
      [cap1,b,"fill1"], [a,cap2,"fill2"],
      [0,b,"empty1"], [a,0,"empty2"],
      [a-Math.min(a,cap2-b), b+Math.min(a,cap2-b),"pour12"],
      [a+Math.min(b,cap1-a), b-Math.min(b,cap1-a),"pour21"]
    ];

    for (let [x,y,move] of states) {
      let key = x + "," + y;
      if (!visited.has(key)) {
        visited.add(key);
        queue.push([x,y,[...path,move]]);
      }
    }
  }

  alert("No solution possible for these values.");
}

function playSolution(steps) {
  let i = 0;
  let interval = setInterval(() => {
    if (i >= steps.length) {
      clearInterval(interval);
      return;
    }
    window[steps[i]]();
    i++;
  }, 700);
}