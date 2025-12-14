

function loadQuizList() {
  const quizList = JSON.parse(localStorage.getItem("quizzes")) || [];
  const ul = document.getElementById("quiz-list");
  ul.innerHTML = "";

  quizList.forEach((quiz, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${quiz.title}</span>
      <a href="quiz.html?index=${index}">Start</a>
    `;
    ul.appendChild(li);
  });
}


typeof document !== 'undefined' && document.getElementById("quiz-list") && loadQuizList();