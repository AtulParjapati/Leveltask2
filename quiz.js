let questions = [];

function addQuestion() {
  const q = document.getElementById("question").value;
  const opt1 = document.getElementById("opt1").value;
  const opt2 = document.getElementById("opt2").value;
  const opt3 = document.getElementById("opt3").value;
  const opt4 = document.getElementById("opt4").value;
  const correct = document.getElementById("correct").value;

  if (!q || !opt1 || !opt2 || !opt3 || !opt4 || !correct) {
    alert("Please fill all fields");
    return;
  }

  const questionObj = {
    question: q,
    options: [opt1, opt2, opt3, opt4],
    answer: correct
  };

  questions.push(questionObj);

  let list = document.getElementById("question-list");
  let li = document.createElement("li");
  li.textContent = q;
  list.appendChild(li);

  document.getElementById("question").value = "";
  document.getElementById("opt1").value = "";
  document.getElementById("opt2").value = "";
  document.getElementById("opt3").value = "";
  document.getElementById("opt4").value = "";
  document.getElementById("correct").value = "";
}

function saveQuiz() {
  const title = document.getElementById("quiz-title").value;

  if (!title || questions.length === 0) {
    alert("Add a title and at least one question");
    return;
  }

  const quizData = JSON.parse(localStorage.getItem("quizzes")) || [];

  quizData.push({ title: title, questions: questions });

  localStorage.setItem("quizzes", JSON.stringify(quizData));

  alert("Quiz Saved Successfully!");
  window.location.href = "index.html";
}
