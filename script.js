

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.style.display = 'none';
  });
  document.getElementById(pageId).style.display = 'block';
}


const questions = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
    answer: "Delhi"
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Venus", "Mars", "Jupiter"],
    answer: "Mars"
  },
  {
    question: "Which language is used for web apps?",
    options: ["Python", "Java", "HTML", "C++"],
    answer: "HTML"
  },
  {
    question: "Who wrote the national anthem of India?",
    options: ["Tagore", "Gandhi", "Nehru", "Bose"],
    answer: "Tagore"
  },
  {
    question: "Which is the largest ocean?",
    options: ["Atlantic", "Indian", "Arctic", "Pacific"],
    answer: "Pacific"
  }
];

let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 10;


function startQuiz() {
  showPage('quiz');
  currentQuestion = 0;
  score = 0;
  showQuestion();
}


function showQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").textContent = q.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(option);
    optionsDiv.appendChild(btn);
  });

  document.getElementById("feedback").textContent = "";
  startTimer();
}


function startTimer() {
  clearInterval(timer);
  timeLeft = 10;
  document.getElementById("timer").textContent = "⏳ Time left: " + timeLeft + "s";

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = "⏳ Time left: " + timeLeft + "s";

    if (timeLeft <= 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);
}


function checkAnswer(selected) {
  clearInterval(timer);
  const correct = questions[currentQuestion].answer;
  const feedback = document.getElementById("feedback");

  if (selected === correct) {
    score++;
    feedback.innerHTML = "🎉 Correct! Well done!";
    feedback.style.color = "green";
    showAppreciation();
  } else {
    feedback.innerHTML = "❌ Wrong! Correct answer: " + correct;
    feedback.style.color = "red";
  }
}


function showAppreciation() {
  const div = document.createElement("div");
  div.textContent = "🌟 Great job!";
  div.className = "appreciation";
  document.body.appendChild(div);

  
  setTimeout(() => {
    div.remove();
  }, 1500);
}


function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}


function showResult() {
  showPage('result');
  document.getElementById("score").textContent = 
    "Your Score: " + score + "/" + questions.length;
}


function saveScore() {
  const username = localStorage.getItem("username");
  let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboard.push({ name: username, score: score });
  localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
  displayLeaderboard();
  showPage('leaderboard');
}

function displayLeaderboard() {
  const list = document.getElementById("leaderboardList");
  list.innerHTML = "";

  const leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];
  leaderboard.sort((a, b) => b.score - a.score);

  leaderboard.forEach(entry => {
    const li = document.createElement("li");
    li.textContent = `${entry.name} - ${entry.score}`;
    list.appendChild(li);
  });
}


function restartQuiz() {
  showPage('home');
}
