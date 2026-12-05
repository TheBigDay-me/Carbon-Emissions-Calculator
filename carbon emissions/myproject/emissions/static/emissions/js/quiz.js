const WEEKS_PER_YEAR = 52;
const FLIGHTS_PER_RETURN_TRIP = 1;   // set to 2 if your per-flight figures are one-way

const questions = [
    {
        key: "transportFactor",       // kg CO2e per mile
        question: "What transport method do you use most frequently?",
        options: [
            { label: "Petrol car",      value: 0.26 },
            { label: "Diesel car",      value: 0.28 },
            { label: "Bus",             value: 0.163 },
            { label: "Train",           value: 0.045 },
            { label: "Walking/Cycling", value: 0 }
        ]
    },
    {
        key: "mileage",               // miles per year, multiplied by Q1
        question: "How much is your annual mileage?",
        options: [
            { label: "Less than 5,000 miles", value: 5000 },
            { label: "5,000-10,000 miles",    value: 7500 },
            { label: "10,000-20,000 miles",   value: 15000 },
            { label: "20,000+ miles",         value: 20000 }
        ]
    },
    {
        key: "diet",                  // kg CO2e per year
        question: "What best matches your diet?",
        options: [
            { label: "Meat most days",           value: 3000 },
            { label: "Meat a few times a week",  value: 2000 },
            { label: "Meat around once a week",  value: 1000 },
            { label: "Vegan",                    value: 900 },
            { label: "Vegetarian",               value: 1200 }
        ]
    },
    {
        key: "home",                  // kg CO2e per year
        question: "What type of property do you live in?",
        options: [
            { label: "Semi-detached", value: 2190 },
            { label: "Detached",      value: 2590 },
            { label: "Terraced",      value: 1985 },
            { label: "Flat",          value: 1800 },
            { label: "Bungalow",      value: 2100 }
        ]
    },
    {
        key: "waste",                 // kg CO2e per year, multiplied by recycling
        question: "How much waste does your household produce annually?",
        options: [
            { label: "Very little",   value: 30 },
            { label: "Below average", value: 45 },
            { label: "Average",       value: 65 },
            { label: "Above average", value: 90 },
            { label: "A lot",         value: 120 }
        ]
    },
    {
        key: "flightCount",           // return trips per year
        question: "How many flight return-trips a year do you take?",
        options: [
            { label: "0",   value: 0 },
            { label: "1",   value: 1 },
            { label: "2-3", value: 2.5 },
            { label: "4-5", value: 4.5 },
            { label: "5+",  value: 6 }
        ]
    },
    {
        key: "flightType",            // kg CO2e per flight
        question: "Are your average flights:",
        options: [
            { label: "Short-haul",    value: 144 },
            { label: "Medium-haul",   value: 234 },
            { label: "Transatlantic", value: 986 }
        ]
    },
    {
        key: "clothing",              // kg CO2e per year
        question: "How many new items of clothing do you buy a year?",
        options: [
            { label: "None", value: 0 },
            { label: "1-3",  value: 21.75 },
            { label: "3-5",  value: 58 },
            { label: "5+",   value: 87 }
        ]
    },
    {
        key: "recycling",             // multiplier applied to the waste answer
        question: "How frequently do you recycle?",
        options: [
            { label: "All the time",      value: 0.4 },
            { label: "Most of the time",  value: 0.6 },
            { label: "Some of the time",  value: 0.75 },
            { label: "Barely",            value: 0.9 },
            { label: "Never",             value: 1 }
        ]
    },
    {
        key: "chocolate",             // kg CO2e per week, multiplied by 52
        question: "How many chocolate bars do you eat in a typical week?",
        options: [
            { label: "0",   value: 0 },
            { label: "1-3", value: 0.4 },
            { label: "3-5", value: 0.8 },
            { label: "5+",  value: 1.0 }
        ]
    },
    {
        key: "takeaway",              // kg CO2e per year
        question: "How many times a week do you have a takeaway?",
        options: [
            { label: "Never",              value: 0 },
            { label: "A few times a week", value: 468 },
            { label: "Most times a week",  value: 780 },
            { label: "Every day",          value: 1092 }
        ]
    }
];

let currentQuestion = 0;
let selectedAnswers = new Array(questions.length).fill(null);
let lockedAnswers = new Array(questions.length).fill(false);
const completionOriginal = document.getElementById("completion").innerHTML;

function restartQuiz() {
    currentQuestion = 0;
    selectedAnswers = new Array(questions.length).fill(null);
    lockedAnswers = new Array(questions.length).fill(false);

    const completion = document.getElementById("completion");
    completion.innerHTML = completionOriginal;
    completion.style.display = "none";

    document.getElementById("quiz").style.display = "";
    displayQuestion();
}

function displayQuestion() {
    const questionData = questions[currentQuestion];

    document.getElementById("question").textContent = questionData.question;

    const optionsContainer = document.getElementById("options");
    optionsContainer.innerHTML = "";

    questionData.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "option";
        button.textContent = option.label;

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
    document.getElementById("next").disabled = selectedAnswers[currentQuestion] === null;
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

function getValue(key) {
    const i = questions.findIndex(q => q.key === key);
    const chosen = selectedAnswers[i];
    return chosen === null ? 0 : questions[i].options[chosen].value;
}

// this function calculates the total emissions based on the selected answers and returns an object containing the categories and total emissions.
function calculateEmissions() {
    const categories = [
        { name: "Transport", kg: getValue("transportFactor") * getValue("mileage") },
        { name: "Diet",      kg: getValue("diet") },
        { name: "Home",      kg: getValue("home") },
        { name: "Waste",     kg: getValue("waste") * getValue("recycling") },
        { name: "Flights",   kg: getValue("flightCount") * FLIGHTS_PER_RETURN_TRIP * getValue("flightType") },
        { name: "Clothing",  kg: getValue("clothing") },
        { name: "Chocolate", kg: getValue("chocolate") * WEEKS_PER_YEAR },
        { name: "Takeaways", kg: getValue("takeaway") }
    ];

    const total = categories.reduce((sum, c) => sum + c.kg, 0);
    categories.sort((a, b) => b.kg - a.kg);
    return { categories, total };
}

function showResults() {
    const { categories, total } = calculateEmissions();

    let html = "<h2>Your Carbon Footprint</h2>";
    html += "<p>Estimated total: <strong>" + Math.round(total).toLocaleString() +
        " kg CO₂e per year</strong> (" + (total / 1000).toFixed(2) + " tonnes).</p>";
    html += "<p>Your biggest source is <strong>" + categories[0].name.toLowerCase() + "</strong>.</p>";

    html += "<h3>Breakdown</h3>";
    categories.forEach(c => {
        html += "<p>" + c.name + ": " + Math.round(c.kg).toLocaleString() + " kg CO₂e</p>";
    });
    html += '<button class="nav-button" onclick="restartQuiz()">Start Over</button>';

    document.getElementById("completion").innerHTML = html;
}

displayQuestion();
