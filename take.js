let quizData;
let currentQuestion = 0;
let score = 0;
let correctAnswers = [];

function loadQuiz() {
  const urlParams = new URLSearchParams(window.location.search);
  const index = urlParams.get("index");

  const allQuizzes = JSON.parse(localStorage.getItem("quizzes")) || [];
  quizData = allQuizzes[index];

  document.getElementById("quiz-title").innerText = quizData.title;
  showQuestion();
}

function showQuestion() {
  const q = quizData.questions[currentQuestion];

  document.getElementById("question-text").innerText = q.question;
  document.getElementById("opt1").innerText = q.options[0];
  document.getElementById("opt2").innerText = q.options[1];
  document.getElementById("opt3").innerText = q.options[2];
  document.getElementById("opt4").innerText = q.options[3];
}

function chooseOption(num) {
  const correct = quizData.questions[currentQuestion].answer;

  if (num == correct) {
    score++;
    correctAnswers.push(`Correct`);
  } else {
    correctAnswers.push(`Correct Option: ${correct}`);
  }

  nextQuestion();
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion >= quizData.questions.length) {
    finishQuiz();
  } else {
    showQuestion();
  }
}

function finishQuiz() {
  localStorage.setItem("score", score + "/" + quizData.questions.length);
  localStorage.setItem("correctAnswers", JSON.stringify(correctAnswers));
  window.location.href = "result.html";
}

typeof document !== 'undefined' && loadQuiz();