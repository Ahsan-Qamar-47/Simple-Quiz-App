const questions = [  // An array of objects, each representing a question and its answers.
    {
        question: "What is the capital of France?",
        answers: [
            { text: "Berlin", correct: false },
            { text: "Madrid", correct: false },
            { text: "Paris", correct: true },
            { text: "Rome", correct: false }
        ]
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Saturn", correct: false }
        ]
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: [
            { text: "Atlantic Ocean", correct: false },
            { text: "Indian Ocean", correct: false },
            { text: "Arctic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true }
        ]
    },
    {
        question: "What is the currency of Japan?",
        answers: [
            { text: "Yen", correct: true },
            { text: "Won", correct: false },
            { text: "Dollar", correct: false },
            { text: "Yuan", correct: false }
        ]
    },
    {
        question: "What is the largest desert on Earth?",
        answers: [
            { text: "Sahara Desert", correct: true },
            { text: "Arabian Desert", correct: false },
            { text: "Gobi Desert", correct: false },
            { text: "Kalahari Desert", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question"); // Reference to the <h2> element that displays the question.
const answerButtons = document.getElementById("answer-buttons"); // Reference to the container for answer buttons.
const nextButton = document.getElementById("next-btn"); // Reference to the "Next" button.

let currentQuestionIndex = 0; // Tracks the current question.
let score = 0; // Tracks the user's score.

function startQuiz() { // Resets the quiz state and starts the quiz.
    currentQuestionIndex = 0;
    score = 0;
    nextButton.textContent = "Next";
    showQuestion();
}

function showQuestion() { // Displays the current question and its answers.
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    const questionNo = currentQuestionIndex + 1;
    questionElement.textContent = `${questionNo}. ${currentQuestion.question}`;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("btn");

        button.dataset.correct = answer.correct;
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() { // Clears the answer buttons and hides the "Next" button.
    nextButton.style.display = "none";
    
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) { // Handles the user's answer selection, checks correctness, and updates the UI.
    const selectedBtn = e.target;
    const correct = selectedBtn.dataset.correct === "true";
    if (correct) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        } else {
            button.classList.add("incorrect");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

function showScore() { // Displays the final score.
    resetState();
    questionElement.textContent = `Your score: ${score}/${questions.length}`;
    nextButton.textContent = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() { // Moves to the next question or shows the score if the quiz is finished.
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (nextButton.textContent === "Play Again") {
        startQuiz();
    } else {
        handleNextButton();
    }
});

startQuiz();
