let comb = [];
let playerStep = 0;
let startBtn = document.querySelector("#start-btn");
let btn0 = document.querySelector("#btn0");
let btn1 = document.querySelector("#btn1");
let btn2 = document.querySelector("#btn2");
let btn3 = document.querySelector("#btn3");
let statusDisplay = document.querySelector("#status-display");
let simonField = document.querySelector("#simon-field");
let buttons = [btn0, btn1, btn2, btn3];
let bestScore = localStorage.getItem("bestScore") || 0;
let currentScoreDisplay = document.querySelector("#current-score");
let bestScoreDisplay = document.querySelector("#best-score");

bestScoreDisplay.innerText = bestScore;

disableButtons();

function sleep(ms) {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      resolve();
    }, ms);
  });
}

function randBtn() {
  return Math.floor(Math.random() * 4);
}

startBtn.addEventListener("click", async () => {
  startBtn.disabled = true;
  disableButtons();
  currentScoreDisplay.innerText = "0";
  statusDisplay.innerText = "3";
  await sleep(800);
  statusDisplay.innerText = "2";
  await sleep(800);
  statusDisplay.innerText = "1";
  await sleep(800);
  statusDisplay.innerText = "GO!";
  await sleep(800);

  await gameLoop();
});

async function gameLoop() {
  comb.push(randBtn());

  await highliting(0);
}

async function highliting(idx) {
  if (idx >= comb.length) {
    statusDisplay.innerText = "Your turn!";
    enableButtons();
    return;
  }

  let num = comb[idx];
  let currentBtn = document.querySelector("#btn" + num);

  currentBtn.classList.add("active");
  await sleep(600);

  currentBtn.classList.remove("active");
  await sleep(200);

  highliting(idx + 1);
}

simonField.addEventListener("click", (event) => {
  if (event.target.tagName === "BUTTON" && event.target.disabled === false) {
    let btnId = event.target.id;
    let clickedBtn = event.target;
    clickedBtn.classList.add("active");

    setTimeout(() => {
      clickedBtn.classList.remove("active");
    }, 250);

    let btnIdx = parseInt(btnId.replace("btn", ""));
    checkPlayerAnswer(btnIdx);
  }
});

function checkPlayerAnswer(btnIdx) {
  if (btnIdx !== comb[playerStep]) {
    let finalScore = comb.length - 1;

    if (finalScore > bestScore) {
      bestScore = finalScore;
      bestScoreDisplay.innerText = bestScore;
      localStorage.setItem("bestScore", bestScore);
    }

    statusDisplay.innerText = "Game Over!";
    comb = [];
    playerStep = 0;
    startBtn.innerText = "Restart Game";
    startBtn.disabled = false;
    return;
  }

  playerStep++;

  if (playerStep === comb.length) {
    statusDisplay.innerText = "Perfect!";
    disableButtons();
    playerStep = 0;

    currentScoreDisplay.innerText = comb.length;

    setTimeout(async () => {
      await gameLoop();
    }, 1000);
  }
}

function disableButtons() {
  buttons.map((btn) => {
    btn.disabled = true;
    return btn;
  });
}

function enableButtons() {
  buttons.map((btn) => {
    btn.disabled = false;
    return btn;
  });
}
