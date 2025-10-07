const quizData = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyper Tool Markup Language"],
        answer: 0
    },
    {
        question: "What does CSS stand for?",
        options: ["Colorful Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets"],
        answer: 2
    },
    {
        question: "Which HTML tag is used to define a paragraph?",
        options: ["<p>", "<h1>", "<div>", "<span>"],
        answer: 0
    },
    {
        question: "Which property is used to change text color in CSS?",
        options: ["text-color", "font-color", "color", "text-style"],
        answer: 2
    },
    {
        question: "Which JavaScript function is used to display a message?",
        options: ["alert()", "console.log()", "print()", "message()"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById('question');
const optionsEl = document.querySelectorAll('.option');
const nextBtn = document.getElementById('next-btn');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const scoreEl = document.getElementById('score');
const totalEl = document.getElementById('total');

function loadQuestion() {
    const currentQuiz = quizData[currentQuestion];
    questionEl.innerText = currentQuiz.question;
    optionsEl.forEach((option, index) => {
        option.innerText = currentQuiz.options[index];
        option.disabled = false;
        option.style.backgroundColor = '#3498db';
    });
    nextBtn.style.display = 'none';
}

function checkAnswer(selected) {
    const currentQuiz = quizData[currentQuestion];
    if (selected === currentQuiz.answer) {
        optionsEl[selected].style.backgroundColor = '#2ecc71';
        score++;
    } else {
        optionsEl[selected].style.backgroundColor = '#e74c3c';
        optionsEl[currentQuiz.answer].style.backgroundColor = '#2ecc71';
    }
    optionsEl.forEach(option => option.disabled = true);
    nextBtn.style.display = 'inline-block';
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    quizContainer.style.display = 'none';
    resultContainer.style.display = 'block';
    scoreEl.innerText = score;
    totalEl.innerText = quizData.length;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    resultContainer.style.display = 'none';
    quizContainer.style.display = 'block';
    loadQuestion();
}

// Initialize the quiz
loadQuestion();
