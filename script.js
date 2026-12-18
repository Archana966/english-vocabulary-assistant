
// ==========================================
// ENGLISH VOCABULARY ASSISTANT
// WORD SEARCH + FREE VOCABULARY QUIZ
// ==========================================


// ==========================================
// 1. WORD SEARCH
// ==========================================

const wordInput = document.getElementById("wordInput");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");

async function searchWord() {
    if (!wordInput || !result) return;

    const word = wordInput.value.trim().toLowerCase();

    if (word === "") {
        result.innerHTML = "<p>Please enter a word.</p>";
        return;
    }

    result.innerHTML = "<p>Searching...</p>";

    try {
        const response = await fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`
        );

        if (!response.ok) {
            throw new Error("Word not found");
        }

        const data = await response.json();
        const wordData = data[0];

        let meaningsHTML = "";
        const synonyms = new Set();
        const antonyms = new Set();

        wordData.meanings.forEach((meaning) => {
            meaningsHTML += `<h3>Part of Speech: ${meaning.partOfSpeech}</h3>`;

            (meaning.definitions || []).forEach((definition) => {
                meaningsHTML += `
                    <p><strong>Meaning:</strong> ${definition.definition}</p>
                    ${definition.example
                        ? `<p><strong>Example:</strong> ${definition.example}</p>`
                        : ""}
                `;

                (definition.synonyms || []).forEach(item => synonyms.add(item));
                (definition.antonyms || []).forEach(item => antonyms.add(item));
            });

            (meaning.synonyms || []).forEach(item => synonyms.add(item));
            (meaning.antonyms || []).forEach(item => antonyms.add(item));
        });

        result.innerHTML = `
            <h2>${wordData.word.toUpperCase()}</h2>

            <p><strong>Pronunciation:</strong>
            ${wordData.phonetic || "Not available"}</p>

            ${meaningsHTML}

            <h3>Synonyms</h3>
            <p>${synonyms.size ? [...synonyms].join(", ") : "Not available"}</p>

            <h3>Antonyms</h3>
            <p>${antonyms.size ? [...antonyms].join(", ") : "Not available"}</p>
        `;

    } catch (error) {
        await showSpellingSuggestions(word);
    }
}


// SPELLING SUGGESTIONS

async function showSpellingSuggestions(word) {
    try {
        const response = await fetch(
            `https://api.datamuse.com/words?sp=${encodeURIComponent(word)}&max=5`
        );

        if (!response.ok) {
            throw new Error("Suggestions unavailable");
        }

        const suggestions = await response.json();

        result.innerHTML = `
            <h3>Word not found!</h3>
            <p>Did you mean one of these words?</p>
        `;

        if (suggestions.length === 0) {
            result.innerHTML += "<p>No suggestions found.</p>";
            return;
        }

        suggestions.forEach((item) => {
            const button = document.createElement("button");

            button.textContent = item.word;
            button.className = "suggestion-btn";

            button.addEventListener("click", () => {
                wordInput.value = item.word;
                searchWord();
            });

            result.appendChild(button);
        });

    } catch (error) {
        result.innerHTML =
            "<p>Unable to check spelling. Please try again.</p>";
    }
}


// SEARCH BUTTON EVENTS

if (searchBtn) {
    searchBtn.addEventListener("click", searchWord);
}

if (wordInput) {
    wordInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            searchWord();
        }
    });
}


// ==========================================
// 2. FREE VOCABULARY QUIZ
// ==========================================

const questionBank = [

    // MEANING

    {
        type: "Meaning",
        difficulty: "Easy",
        word: "Brave",
        question: "What is the meaning of Brave?",
        options: ["Fearless", "Lazy", "Weak", "Angry"],
        answer: 0,
        explanation: "Brave means showing courage."
    },

    {
        type: "Meaning",
        difficulty: "Medium",
        word: "Diligent",
        question: "What does Diligent mean?",
        options: ["Careless", "Hardworking", "Impatient", "Confused"],
        answer: 1,
        explanation: "Diligent means hardworking and careful."
    },

    {
        type: "Meaning",
        difficulty: "Hard",
        word: "Obsolete",
        question: "What does Obsolete mean?",
        options: ["Very expensive", "No longer in use", "Extremely useful", "Recently created"],
        answer: 1,
        explanation: "Obsolete means outdated or no longer used."
    },


    // SYNONYMS

    {
        type: "Synonyms",
        difficulty: "Easy",
        word: "Happy",
        question: "Choose the synonym of Happy.",
        options: ["Sad", "Joyful", "Angry", "Tired"],
        answer: 1,
        explanation: "Joyful means feeling happy."
    },

    {
        type: "Synonyms",
        difficulty: "Medium",
        word: "Beautiful",
        question: "Choose the synonym of Beautiful.",
        options: ["Ugly", "Attractive", "Dirty", "Weak"],
        answer: 1,
        explanation: "Attractive means pleasing to look at."
    },

    {
        type: "Synonyms",
        difficulty: "Hard",
        word: "Abundant",
        question: "Choose the synonym of Abundant.",
        options: ["Scarce", "Limited", "Plentiful", "Empty"],
        answer: 2,
        explanation: "Plentiful means existing in large quantities."
    },


    // ANTONYMS

    {
        type: "Antonyms",
        difficulty: "Easy",
        word: "Ancient",
        question: "Choose the antonym of Ancient.",
        options: ["Old", "Historic", "Modern", "Past"],
        answer: 2,
        explanation: "Modern is the opposite of Ancient."
    },

    {
        type: "Antonyms",
        difficulty: "Medium",
        word: "Expand",
        question: "Choose the antonym of Expand.",
        options: ["Increase", "Grow", "Spread", "Contract"],
        answer: 3,
        explanation: "Contract means to become smaller."
    },

    {
        type: "Antonyms",
        difficulty: "Hard",
        word: "Transparent",
        question: "Choose the antonym of Transparent.",
        options: ["Clear", "Obvious", "Visible", "Opaque"],
        answer: 3,
        explanation: "Opaque means not allowing light to pass through."
    },


    // FILL IN THE BLANKS

    {
        type: "Fill in the blanks",
        difficulty: "Easy",
        word: "Intelligent",
        question: "She is very _____ in mathematics.",
        options: ["Intelligent", "Angry", "Weak", "Lazy"],
        answer: 0,
        explanation: "Intelligent means having good understanding."
    },

    {
        type: "Fill in the blanks",
        difficulty: "Medium",
        word: "Are",
        question: "The students _____ preparing for the exam.",
        options: ["is", "am", "are", "was"],
        answer: 2,
        explanation: "Are agrees with the plural subject students."
    },

    {
        type: "Fill in the blanks",
        difficulty: "Hard",
        word: "Smoothly",
        question: "Despite the heavy rain, the match continued _____.",
        options: ["smoothly", "because", "although", "unless"],
        answer: 0,
        explanation: "Smoothly means continuing without problems."
    },


    // SENTENCE USAGE

    {
        type: "Sentence usage",
        difficulty: "Easy",
        word: "Generous",
        question: "Which sentence uses Generous correctly?",
        options: [
            "She is generous and shares her food.",
            "He generous yesterday school.",
            "Generous is running quickly.",
            "They generous the book."
        ],
        answer: 0,
        explanation: "Generous describes someone willing to share."
    },

    {
        type: "Sentence usage",
        difficulty: "Medium",
        word: "Reluctant",
        question: "Which sentence uses Reluctant correctly?",
        options: [
            "He was reluctant to speak in front of the crowd.",
            "She reluctant the blue bag.",
            "Reluctant is a happy celebration.",
            "They were reluctant quickly the road."
        ],
        answer: 0,
        explanation: "Reluctant means unwilling or hesitant."
    },

    {
        type: "Sentence usage",
        difficulty: "Hard",
        word: "Meticulous",
        question: "Which sentence uses Meticulous correctly?",
        options: [
            "She was meticulous while checking every detail.",
            "He meticulous the window yesterday.",
            "Meticulous means moving very fast.",
            "They are meticulous to the market."
        ],
        answer: 0,
        explanation: "Meticulous means showing great attention to detail."
    },


    // SPELLING

    {
        type: "Spelling",
        difficulty: "Easy",
        word: "Accommodate",
        question: "Choose the correct spelling.",
        options: [
            "Acommodate",
            "Accomodate",
            "Accommodate",
            "Acomodate"
        ],
        answer: 2,
        explanation: "The correct spelling is Accommodate."
    },

    {
        type: "Spelling",
        difficulty: "Medium",
        word: "Necessary",
        question: "Choose the correct spelling.",
        options: [
            "Neccessary",
            "Necessary",
            "Necesary",
            "Neccesary"
        ],
        answer: 1,
        explanation: "Necessary is spelled with one c and two s letters."
    },

    {
        type: "Spelling",
        difficulty: "Hard",
        word: "Privilege",
        question: "Choose the correct spelling.",
        options: [
            "Privilage",
            "Priviledge",
            "Privilege",
            "Privelege"
        ],
        answer: 2,
        explanation: "The correct spelling is Privilege."
    }

];


// ==========================================
// 3. QUIZ VARIABLES
// ==========================================

const quizWord = document.getElementById("quizWord");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const quizScore = document.getElementById("quizScore");

const startQuizBtn = document.getElementById("startQuizBtn");
const nextQuizBtn = document.getElementById("nextQuizBtn");

const quizQuestion = document.getElementById("quizQuestion");
const quizStatus = document.getElementById("quizStatus");

let currentQuestion = 0;
let score = 0;
let answered = false;

let quizQuestions = [];
let usedQuestions = [];

const quizTypes = [
    "Meaning",
    "Synonyms",
    "Antonyms",
    "Fill in the blanks",
    "Sentence usage",
    "Spelling"
];


// ==========================================
// 4. SHUFFLE QUESTIONS
// ==========================================

function shuffleArray(items) {

    const shuffled = [...items];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


// ==========================================
// 5. ADAPTIVE DIFFICULTY
// ==========================================

function getDifficulty() {

    if (currentQuestion === 0) {
        return "Easy";
    }

    const accuracy = score / currentQuestion;

    if (accuracy >= 0.7) {
        return "Hard";
    }

    if (accuracy >= 0.4) {
        return "Medium";
    }

    return "Easy";
}


// ==========================================
// 6. SELECT QUESTIONS
// ==========================================

function chooseQuestion(type = null) {

    const difficulty = getDifficulty();

    let available = questionBank.filter((question) => {

        return (
            !usedQuestions.includes(question) &&
            (!type || question.type === type) &&
            question.difficulty === difficulty
        );

    });

    if (available.length === 0) {

        available = questionBank.filter((question) => {

            return (
                !usedQuestions.includes(question) &&
                (!type || question.type === type)
            );

        });
    }

    if (available.length === 0) {
        return null;
    }

    const selected = shuffleArray(available)[0];

    usedQuestions.push(selected);

    return selected;
}


// ==========================================
// 7. PREPARE 10 QUESTIONS
// ==========================================

function prepareQuiz() {

    usedQuestions = [];

    // One question from each of the six types

    const firstSix = shuffleArray(quizTypes).map((type) => {

        return chooseQuestion(type);

    });

    // Four additional questions

    const remaining = [];

    while (remaining.length < 4) {

        const question = chooseQuestion();

        if (!question) {
            break;
        }

        remaining.push(question);
    }

    quizQuestions = shuffleArray(
        [...firstSix, ...remaining].filter(Boolean)
    );
}


// ==========================================
// 8. START QUIZ
// ==========================================

function startQuiz() {

    if (
        !quizWord ||
        !quizOptions ||
        !quizFeedback ||
        !quizScore ||
        !startQuizBtn ||
        !nextQuizBtn
    ) {

        console.error("Quiz HTML elements are missing.");
        return;
    }

    currentQuestion = 0;
    score = 0;
    answered = false;

    prepareQuiz();

    quizScore.textContent =
        `Score: 0/${quizQuestions.length}`;

    quizFeedback.textContent = "";

    startQuizBtn.disabled = true;
    startQuizBtn.textContent = "Quiz in Progress";

    showQuestion();
}


// ==========================================
// 9. DISPLAY QUESTION
// ==========================================

function showQuestion() {

    if (currentQuestion >= quizQuestions.length) {

        finishQuiz();
        return;
    }

    answered = false;

    const question = quizQuestions[currentQuestion];

    quizWord.textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length} | ${question.word}`;

    if (quizQuestion) {

        quizQuestion.textContent = question.question;

    } else {

        quizWord.textContent += "\n" + question.question;
        quizWord.style.whiteSpace = "pre-line";
    }

    if (quizStatus) {

        quizStatus.textContent =
            `Type: ${question.type} | Difficulty: ${question.difficulty}`;
    }

    quizFeedback.textContent = "";
    quizOptions.innerHTML = "";

    nextQuizBtn.style.display = "none";

    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.textContent = option;
        button.className = "quiz-option";

        button.addEventListener("click", () => {

            checkAnswer(index);

        });

        quizOptions.appendChild(button);

    });
}


// ==========================================
// 10. CHECK ANSWER
// ==========================================

function checkAnswer(selectedIndex) {

    if (answered) {
        return;
    }

    answered = true;

    const question = quizQuestions[currentQuestion];

    const buttons =
        quizOptions.querySelectorAll("button");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === question.answer) {

            button.style.backgroundColor = "#b7f7c1";
            button.style.border = "2px solid #218838";

        } else if (index === selectedIndex) {

            button.style.backgroundColor = "#f7b7b7";
            button.style.border = "2px solid #dc3545";

        }

    });

    if (selectedIndex === question.answer) {

        score++;

        quizFeedback.textContent =
            "Correct! " + question.explanation;

    } else {

        quizFeedback.textContent =
            "Wrong! Correct answer: " +
            question.options[question.answer] +
            ". " +
            question.explanation;
    }

    quizScore.textContent =
        `Score: ${score}/${quizQuestions.length}`;

    if (currentQuestion === quizQuestions.length - 1) {

        nextQuizBtn.style.display = "none";

        finishQuiz();

    } else {

        nextQuizBtn.style.display = "inline-block";
        nextQuizBtn.textContent = "Next Question";

    }
}


// ==========================================
// 11. NEXT QUESTION
// ==========================================

function nextQuestion() {

    if (!answered) {
        return;
    }

    currentQuestion++;

    showQuestion();
}


// ==========================================
// 12. FINISH QUIZ
// ==========================================

function finishQuiz() {

    const total = quizQuestions.length;

    const percentage = total
        ? Math.round((score / total) * 100)
        : 0;

    quizWord.textContent = "Quiz Completed!";

    if (quizQuestion) {

        quizQuestion.textContent =
            `Your final score is ${score} out of ${total} (${percentage}%).`;

    } else {

        quizWord.textContent =
            `Quiz Completed! Your final score is ${score} out of ${total} (${percentage}%).`;

    }

    if (quizStatus) {

        quizStatus.textContent =
            "Great work! Press Restart Quiz to try again.";

    }

    quizOptions.innerHTML = "";
    quizFeedback.textContent = "";

    quizScore.textContent =
        `Final Score: ${score}/${total}`;

    nextQuizBtn.style.display = "none";

    startQuizBtn.disabled = false;
    startQuizBtn.textContent = "Restart Quiz";
}


// ==========================================
// 13. BUTTON EVENTS
// ==========================================

if (startQuizBtn) {

    startQuizBtn.addEventListener("click", startQuiz);

}

if (nextQuizBtn) {

    nextQuizBtn.addEventListener("click", nextQuestion);

}

// ==========================================
// DAILY VOCABULARY FEATURE
// ==========================================

const dailyWords = [
    {
        word: "Ambitious",
        meaning: "Having a strong desire to achieve success.",
        telugu: "జీవితంలో గొప్ప లక్ష్యాలను సాధించాలనే కోరిక.",
        example: "She is an ambitious student."
    },
    {
        word: "Confident",
        meaning: "Feeling sure about yourself and your abilities.",
        telugu: "తనపై తనకు నమ్మకం ఉండటం.",
        example: "He is confident about his interview."
    },
    {
        word: "Grateful",
        meaning: "Feeling thankful for something.",
        telugu: "ఎవరైనా చేసిన సహాయానికి కృతజ్ఞతగా ఉండటం.",
        example: "I am grateful for your help."
    },
    {
        word: "Persistent",
        meaning: "Continuing to try even when something is difficult.",
        telugu: "కష్టాలు వచ్చినా ప్రయత్నాన్ని ఆపకుండా ఉండటం.",
        example: "Persistent students achieve their goals."
    },
    {
        word: "Efficient",
        meaning: "Working well without wasting time or effort.",
        telugu: "సమయం మరియు శ్రమ వృథా చేయకుండా పని చేయడం.",
        example: "She is an efficient worker."
    },
    {
        word: "Curious",
        meaning: "Wanting to learn or know something.",
        telugu: "కొత్త విషయాలు తెలుసుకోవాలనే ఆసక్తి.",
        example: "Children are naturally curious."
    },
    {
        word: "Humble",
        meaning: "Not thinking that you are better than others.",
        telugu: "గర్వం లేకుండా వినయంగా ఉండటం.",
        example: "He is successful but humble."
    },
    {
        word: "Adapt",
        meaning: "To change according to a new situation.",
        telugu: "కొత్త పరిస్థితులకు అనుగుణంగా మారడం.",
        example: "We must adapt to new technology."
    },
    {
        word: "Reliable",
        meaning: "Someone who can be trusted.",
        telugu: "నమ్మదగిన వ్యక్తి.",
        example: "She is a reliable friend."
    },
    {
        word: "Optimistic",
        meaning: "Expecting good things to happen.",
        telugu: "మంచి జరుగుతుందని ఆశించడం.",
        example: "Stay optimistic about your future."
    }
];


// DISPLAY DAILY WORDS

function displayDailyWords() {

    const dailyWordsContainer =
        document.getElementById("dailyWords");

    if (!dailyWordsContainer) return;

    // Select five words based on the current date.
    const today = new Date();

    const dayNumber = Math.floor(
        new Date(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        ).getTime() / 86400000
    );

    const startIndex = (dayNumber * 5) % dailyWords.length;

    let selectedWords = [];

    for (let i = 0; i < 5; i++) {
        selectedWords.push(
            dailyWords[(startIndex + i) % dailyWords.length]
        );
    }

    dailyWordsContainer.innerHTML = "";

    selectedWords.forEach((item) => {

        const card = document.createElement("div");

        card.className = "daily-word-card";

        card.innerHTML = `
            <h3>${item.word}</h3>

            <p>
                <strong>Meaning:</strong>
                ${item.meaning}
            </p>

            <p>
                <strong>Telugu:</strong>
                ${item.telugu}
            </p>

            <p>
                <strong>Example:</strong>
                ${item.example}
            </p>
        `;

        dailyWordsContainer.appendChild(card);

    });

}


// LOAD DAILY VOCABULARY

displayDailyWords();

