const questions = [
    {
        question: "QUESTION 1 - Enter your question here",
        options: ["Option A – Placeholder 1", "Option B – Placeholder 2", "Option C – Placeholder 3", "Option D – Placeholder 4"]
    },
    {
        question: "QUESTION 2 - Enter your question here",
        options: ["Option A – Placeholder 1", "Option B – Placeholder 2", "Option C – Placeholder 3", "Option D – Placeholder 4"]
    },
    {
        question: "QUESTION 3 - Enter your question here",
        options: ["Option A – Placeholder 1", "Option B – Placeholder 2", "Option C – Placeholder 3", "Option D – Placeholder 4"]
    }
];

let currentQuestion = 0;
let selectedAnswers = new Array(questions.length).fill(null);
let lockedAnswers = new Array(questions.length).fill(false);

function displayQuestion() {
    const questionData = questions[currentQuestion];

    document.getElementById("question").textContent = questionData.question;

    const optionsContainer = document.getElementById("options");
    optionsContainer.innerHTML = "";

    questionData.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "option";
        button.textContent = option;

        if (selectedAnswers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        if (lockedAnswers[currentQuestion]) {
            button.disabled = true;
        }

        button.onclick = function () {
            selectAnswer(index);
        };

        optionsContainer.appendChild(button);
    });

    document.getElementById("previous").disabled = currentQuestion === 0;
    document.getElementById("next").textContent =
        currentQuestion === questions.length - 1 ? "Finish" : "Next";
    document.getElementById("progress").textContent =
        "Question " + (currentQuestion + 1) + " of " + questions.length;
}

function selectAnswer(index) {
    if (lockedAnswers[currentQuestion]) return;
    selectedAnswers[currentQuestion] = index;
    displayQuestion();
}

function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        displayQuestion();
    } else {
        document.getElementById("quiz").style.display = "none";
        document.getElementById("completion").style.display = "block";
    }
}

function previousQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        displayQuestion();
    }
}

function showResults() {
    let html = "<h2>Your Answers</h2>";
    questions.forEach((q, i) => {
        const chosen = selectedAnswers[i];
        html += "<p><strong>" + q.question + "</strong><br>" +
            (chosen === null ? "Not answered" : q.options[chosen]) + "</p>";
    });
    document.getElementById("completion").innerHTML = html;
}

displayQuestion();