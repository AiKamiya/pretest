// =========================
// GAME DATA
// =========================

let player = {
  name: "",
  hp: 3,
  level: 1,
  xp: 0,
  int: 0,
  score: 0
};

let currentMode = "";
let currentQuestion = null;
let timeLeft = 0;
let timerInterval = null;
let reviewLog = [];

// =========================
// QUESTION BANK
// =========================

const questionBank = {

Easy: [
{question:"What is the meaning of 'apple'?", options:["Car","Fruit","House","Book"], correct:"Fruit"},
{question:"She ___ to school every day.", options:["go","goes","gone","going"], correct:"goes"},
{question:"Opposite of 'big'?", options:["Small","Tall","Fast","Cold"], correct:"Small"},
{question:"I have ___ cat.", options:["a","an","the","is"], correct:"a"},
{question:"Plural of 'child'?", options:["Childs","Children","Childes","Childrens"], correct:"Children"},
{question:"What color is the sky?", options:["Blue","Red","Green","Yellow"], correct:"Blue"},
{question:"He ___ playing football.", options:["is","are","am","be"], correct:"is"},
{question:"Opposite of 'hot'?", options:["Cold","Warm","Cool","Heat"], correct:"Cold"},
{question:"She is my ___ (female sibling).", options:["Brother","Sister","Father","Uncle"], correct:"Sister"},
{question:"We ___ happy.", options:["is","are","am","be"], correct:"are"},
{question:"Cat and dog are ___", options:["Animals","Cars","Foods","Colors"], correct:"Animals"},
{question:"Opposite of 'fast'?", options:["Slow","Quick","Run","Jump"], correct:"Slow"},
{question:"There ___ three apples.", options:["is","are","am","be"], correct:"are"},
{question:"Sun rises in the ___", options:["West","East","North","South"], correct:"East"},
{question:"I ___ a student.", options:["is","are","am","be"], correct:"am"}
],

Hard: [
{question:"Choose correct sentence:", options:["She don't like milk","She doesn't like milk","She not like milk","She no like milk"], correct:"She doesn't like milk"},
{question:"Synonym of 'quick'?", options:["Slow","Fast","Late","Weak"], correct:"Fast"},
{question:"He has lived here ___ 2020.", options:["for","since","at","in"], correct:"since"},
{question:"If I ___ rich, I would travel.", options:["am","was","were","be"], correct:"were"},
{question:"Passive form of 'They make cake'?", options:["Cake is made by them","Cake made by them","Cake was make","Cake makes"], correct:"Cake is made by them"},
{question:"Antonym of 'increase'?", options:["Grow","Reduce","Add","Expand"], correct:"Reduce"},
{question:"She is ___ honest person.", options:["a","an","the","is"], correct:"an"},
{question:"I have finished my work ___", options:["already","yet","still","just now"], correct:"already"},
{question:"Comparative of 'good'?", options:["Gooder","More good","Better","Best"], correct:"Better"},
{question:"He speaks English very ___", options:["good","well","better","best"], correct:"well"},
{question:"The book ___ on the table.", options:["is","are","am","be"], correct:"is"},
{question:"She was tired ___ she continued working.", options:["but","and","because","so"], correct:"but"},
{question:"Plural of 'mouse'?", options:["Mouses","Mice","Mouse","Mices"], correct:"Mice"},
{question:"I prefer tea ___ coffee.", options:["than","to","from","with"], correct:"to"},
{question:"He asked me where I ___ from.", options:["am","was","were","be"], correct:"was"}
]

};

// =========================
// START GAME
// =========================

function startGame() {
  const name = document.getElementById("nickname").value;
  if (!name) return alert("Enter nickname!");

  player.name = name;

  if (localStorage.getItem(name)) {
    player = JSON.parse(localStorage.getItem(name));
  }

  document.getElementById("loginScreen").classList.add("hidden");
  document.getElementById("modeScreen").classList.remove("hidden");
}

// =========================
// MODE SELECT
// =========================

function selectMode(mode) {
  currentMode = mode;

  timeLeft = (mode === "easy") ? 15 : 20;

  document.getElementById("modeScreen").classList.add("hidden");
  document.getElementById("gameScreen").classList.remove("hidden");

  updateUI();
  loadQuestion();
}

// =========================
// LOAD QUESTION
// =========================

function loadQuestion() {
  const questions = questionBank[currentMode];

  if (!questions) return;

  currentQuestion = questions[Math.floor(Math.random() * questions.length)];

  document.getElementById("question").innerText = currentQuestion.question;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";

  currentQuestion.options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.onclick = () => checkAnswer(option);
    answersDiv.appendChild(btn);
  });

  startTimer();
}

// =========================
// CHECK ANSWER
// =========================

function checkAnswer(answer) {
  clearInterval(timerInterval);

  reviewLog.push({
    question: currentQuestion.question,
    yourAnswer: answer,
    correctAnswer: currentQuestion.correct
  });

  if (answer === currentQuestion.correct) {
    player.score += 10;
    player.int += 1;
    player.xp += 20;

    if (player.xp >= 100) {
      player.hp += 1;
      player.level += 1;
      player.xp = 0;
    }
  } else {
    player.hp -= 1;
  }

  updateUI();

  if (player.hp <= 0) {
    endGame();
  } else {
    loadQuestion();
  }
}

// =========================
// TIMER
// =========================

function startTimer() {
  document.getElementById("timer").innerText = "Time: " + timeLeft;

  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = "Time: " + timeLeft;

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      player.hp -= 1;
      updateUI();

      if (player.hp <= 0) {
        endGame();
      } else {
        timeLeft = (currentMode === "easy") ? 15 : 20;
        loadQuestion();
      }
    }
  }, 1000);
}

// =========================
// UPDATE UI
// =========================

function updateUI() {
  document.getElementById("playerName").innerText = player.name;
  document.getElementById("hp").innerText = player.hp;
  document.getElementById("level").innerText = player.level;
  document.getElementById("int").innerText = player.int;
  document.getElementById("score").innerText = player.score;

  document.getElementById("xpFill").style.width = player.xp + "%";
}

// =========================
// END GAME
// =========================

function endGame() {
  document.getElementById("gameScreen").classList.add("hidden");
  document.getElementById("resultScreen").classList.remove("hidden");

  document.getElementById("finalStats").innerHTML = `
    Nickname: ${player.name}<br>
    Mode: ${currentMode}<br>
    Score: ${player.score}<br>
    Level: ${player.level}<br>
    INT: ${player.int}<br>
    HP Left: ${player.hp}
  `;

  localStorage.setItem(player.name, JSON.stringify(player));
}

// =========================
// DOWNLOAD RESULT
// =========================

function downloadResult() {
  let content = `English Quest Result\n\n`;
  content += `Nickname: ${player.name}\n`;
  content += `Mode: ${currentMode}\n`;
  content += `Score: ${player.score}\n\n`;
  content += `Review:\n`;

  reviewLog.forEach((item, index) => {
    content += `\n${index + 1}. ${item.question}\n`;
    content += `Your Answer: ${item.yourAnswer}\n`;
    content += `Correct Answer: ${item.correctAnswer}\n`;
  });

  const blob = new Blob([content], { type: "text/plain" });
  const link = document.createElement("a");

  link.href = URL.createObjectURL(blob);
  link.download = `${player.name}_result.txt`;
  link.click();
}

// =========================
// RESTART
// =========================

function restartGame() {
  reviewLog = [];
  player.hp = 3;

  document.getElementById("resultScreen").classList.add("hidden");
  document.getElementById("modeScreen").classList.remove("hidden");
}