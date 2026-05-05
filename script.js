document.addEventListener("DOMContentLoaded", () => {
  const questions = {
    easy: [
      { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Language", "None"], answer: 0 },
      { q: "Which color is produced by mixing red and blue?", options: ["Green", "Purple", "Orange", "Yellow"], answer: 1 },
      { q: "What is 5 + 3?", options: ["6", "7", "8", "9"], answer: 2 },
      { q: "Which is the largest ocean?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], answer: 2 },
      { q: "How many days are in a week?", options: ["5", "6", "7", "8"], answer: 2 }
    ],
    medium: [
      { q: "Which CSS property changes text color?", options: ["font-color", "text-color", "color", "background-color"], answer: 2 },
      { q: "What does JS stand for?", options: ["Java Style", "JavaScript", "Java Source", "Java Server"], answer: 1 },
      { q: "What is the capital of Australia?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: 2 },
      { q: "Which planet is known as Red Planet?", options: ["Venus", "Mars", "Jupiter", "Saturn"], answer: 1 },
      { q: "What is 12 x 12?", options: ["124", "144", "134", "154"], answer: 1 }
    ],
    hard: [
      { q: "What does CSS stand for?", options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], answer: 1 },
      { q: "Which method adds an element to end of array in JS?", options: ["push()", "pop()", "shift()", "unshift()"], answer: 0 },
      { q: "What is the chemical symbol for Gold?", options: ["Go", "Au", "Ag", "Gd"], answer: 1 },
      { q: "Who painted Mona Lisa?", options: ["Van Gogh", "Picasso", "Leonardo da Vinci", "Michelangelo"], answer: 2 },
      { q: "What is 15²?", options: ["225", "215", "235", "245"], answer: 0 }
    ]
  };

  let currentLevel = "";
  let currentQuestions = [];
  let currentIndex = 0;
  let score = 0;
  let timeLeft = 30;
  let timerInterval;

  const startScreen = document.getElementById("start-screen");
  const quizScreen = document.getElementById("quiz-screen");
  const resultScreen = document.getElementById("result-screen");
  const levelButtons = document.querySelectorAll(".level-btn");
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const timeEl = document.getElementById("time");
  const scoreEl = document.getElementById("score");
  const currentEl = document.getElementById("current");
  const totalEl = document.getElementById("total");
  const finalScoreEl = document.getElementById("final-score");
  const finalTotalEl = document.getElementById("final-total");
  const resultMessageEl = document.getElementById("result-message");
  const restartBtn = document.getElementById("restart-btn");

  levelButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      currentLevel = e.target.dataset.level;
      startQuiz();
    });
  });

  restartBtn.addEventListener("click", () => {
    resetQuiz();
  });

  function startQuiz() {
    currentQuestions = questions[currentLevel];
    currentIndex = 0;
    score = 0;
    timeLeft = 30;
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");
    totalEl.textContent = currentQuestions.length;
    loadQuestion();
    startTimer();
  }

  function loadQuestion() {
    if (currentIndex >= currentQuestions.length) {
      endQuiz();
      return;
    }
    const q = currentQuestions[currentIndex];
    questionEl.textContent = q.q;
    currentEl.textContent = currentIndex + 1;
    optionsEl.innerHTML = "";
    q.options.forEach((opt, index) => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      btn.classList.add("option-btn");
      btn.addEventListener("click", () => selectAnswer(index, btn));
      optionsEl.appendChild(btn);
    });
  }

  function selectAnswer(selectedIndex, btn) {
    const correctIndex = currentQuestions[currentIndex].answer;
    const allButtons = document.querySelectorAll(".option-btn");
    allButtons.forEach(b => b.classList.add("disabled"));
    if (selectedIndex === correctIndex) {
      btn.classList.add("correct");
      score++;
      scoreEl.textContent = score;
    } else {
      btn.classList.add("wrong");
      allButtons[correctIndex].classList.add("correct");
    }
    setTimeout(() => {
      currentIndex++;
      loadQuestion();
      resetTimer();
    }, 1000);
  }

  function startTimer() {
    timeEl.textContent = timeLeft;
    timerInterval = setInterval(() => {
      timeLeft--;
      timeEl.textContent = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        currentIndex++;
        loadQuestion();
        resetTimer();
      }
    }, 1000);
  }

  function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = 30;
    if (currentIndex < currentQuestions.length) {
      startTimer();
    }
  }

  function endQuiz() {
    clearInterval(timerInterval);
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");
    finalScoreEl.textContent = score;
    finalTotalEl.textContent = currentQuestions.length;
    if (score >= 4) {
      resultMessageEl.textContent = "Excellent! You did great!";
    } else if (score >= 2) {
      resultMessageEl.textContent = "Good effort! Keep practicing.";
    } else {
      resultMessageEl.textContent = "Keep learning and try again!";
    }
  }

  function resetQuiz() {
    resultScreen.classList.remove("active");
    startScreen.classList.add("active");
  }
});