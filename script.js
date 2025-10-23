const questions = [
  {
    question: "What is the capital of France?",
    answers: ["Paris", "London", "Rome", "Berlin"],
    correct: "Paris"
  },
  {
    question: "Which language is used for web development?",
    answers: ["Python", "HTML", "C++", "Java"],
    correct: "HTML"
  },
  {
    question: "What does CSS stand for?",
    answers: ["Cascading Style Sheets", "Colorful Style Sheets", "Computer Style Sheets", "Creative Style Sheets"],
    correct: "Cascading Style Sheets"
  }
];

const questionEl = document.getElementById('question');
const answerButtons = document.getElementById('answer-buttons');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const scoreEl = document.getElementById('score');

let currentQuestion = 0;
let score = 0;

// Show a question
function showQuestion() {
  clearAnswers();
  questionEl.textContent = questions[currentQuestion].question;
  
  questions[currentQuestion].answers.forEach(answer => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.textContent = answer;
    button.classList.add('btn');
    button.addEventListener('click', selectAnswer);
    li.appendChild(button);
    answerButtons.appendChild(li);
  });
}

// Clear previous answers
function clearAnswers() {
  answerButtons.innerHTML = '';
}

// Handle answer selection
function selectAnswer(e) {
  const selected = e.target.textContent;
  if(selected === questions[currentQuestion].correct){
    score++;
  }
  currentQuestion++;
  if(currentQuestion < questions.length){
    showQuestion();
  } else {
    showScore();
  }
}

// Show final score
function showScore() {
  questionEl.textContent = 'Quiz Finished!';
  answerButtons.innerHTML = '';
  scoreEl.textContent = `Your score: ${score} / ${questions.length}`;
  scoreEl.classList.remove('hide');
  restartBtn.classList.remove('hide');
  nextBtn.classList.add('hide');
}

// Restart quiz
restartBtn.addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  scoreEl.classList.add('hide');
  restartBtn.classList.add('hide');
  nextBtn.classList.remove('hide');
  showQuestion();
});

// Initial call
showQuestion();
