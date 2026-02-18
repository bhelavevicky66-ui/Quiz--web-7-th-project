const questions = [
    {
        q: "Which method adds an element to the end of an array?",
        options: ["pop()", "shift()", "push()", "map()"],
        answer: 2
    },
    {
        q: "What does === do in JavaScript?",
        options: ["Compares only values", "Compares only types", "Compares both value and type", "Does nothing"],
        answer: 2
    },
    {
        q: "What is the initial state of a Promise?",
        options: ["Resolved", "Rejected", "Pending", "Finished"],
        answer: 2
    },
    {
        q: "Which method executes a function for each element in an array?",
        options: ["forEach()", "filter()", "reduce()", "push()"],
        answer: 0
    },
    {
        q: "Which is the correct arrow function syntax?",
        options: ["function => {}", "() => {}", "=> function()", "function() => {}"],
        answer: 1
    }
];

let current = 0;
let score = 0;

let home = document.getElementById("home");
let quiz = document.getElementById("quiz");
let result = document.getElementById("result");

let questionEl = document.getElementById("question");
let optionsEl = document.getElementsByClassName("option");
let finalScore = document.getElementById("finalScore");

function startQuiz() {
    home.style.display = "none";
    quiz.style.display = "block";
    loadQuestion();
}

function loadQuestion() {
    questionEl.innerText = questions[current].q;

    for (let i = 0; i < 4; i++) {
        optionsEl[i].innerText = questions[current].options[i];
    }
}

function checkAnswer(index) {
    let feedback = document.getElementById("feedback");

    if (index === questions[current].answer) {
        score++;
        feedback.innerText = "Correct!";
        feedback.className = "feedback correct";
    } else {
        feedback.innerText = "Incorrect!";
        feedback.className = "feedback incorrect";
    }

    feedback.style.display = "block";

    setTimeout(() => {
        feedback.style.display = "none";
        current++;

        if (current < questions.length) {
            loadQuestion();
        } else {
            quiz.style.display = "none";
            result.style.display = "block";
            finalScore.innerText = `Your Score: ${score} out of ${questions.length}`;
        }
    }, 1000);
}

function retryQuiz() {
    current = 0;
    score = 0;
    result.style.display = "none";
    quiz.style.display = "block";
    loadQuestion();
}

function goHome() {
    current = 0;
    score = 0;
    result.style.display = "none";
    home.style.display = "block";
}
