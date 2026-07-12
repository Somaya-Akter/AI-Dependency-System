const USER_STORAGE_KEY = "adasUsers";
const CURRENT_USER_KEY = "adasCurrentUser";
const HISTORY_STORAGE_KEY = "adasAssessmentHistory";

let currentQuestionIndex = 0;
let selectedAnswers = {};
let studentProfile = {};

const interactiveQuestions = [
    {
        id: "q1",
        category: "usage",
        badge: "🤖 AI Usage Behavior",
        question: "How often do you use AI tools (e.g., ChatGPT, Gemini) for academic purposes?",
        visual: "Assignments • Reports • Coding • Research • Exam Preparation",
        options: [
            { text: "Rarely", risk: 0 },
            { text: "Sometimes", risk: 33 },
            { text: "Often", risk: 67 },
            { text: "Always", risk: 100 }
        ]
    },
    {
        id: "q2",
        category: "verification",
        badge: "✅ Verification Habit",
        question: "How often do you verify AI-generated answers from other sources?",
        visual: "Books • Journals • Class Notes • Teachers • Reliable Websites",
        options: [
            { text: "Always", risk: 0 },
            { text: "Often", risk: 33 },
            { text: "Sometimes", risk: 67 },
            { text: "Never", risk: 100 }
        ]
    },
    {
        id: "q3",
        category: "usage",
        badge: "🧠 Self-Effort Check",
        question: "I try to solve problems myself before using AI",
        visual: "Think first → then use AI as support",
        options: [
            { text: "Strongly Agree", risk: 0 },
            { text: "Agree", risk: 33 },
            { text: "Neutral", risk: 67 },
            { text: "Disagree", risk: 100 }
        ]
    },
    {
        id: "q4",
        category: "critical",
        badge: "🧩 Advanced Pattern Puzzle",
        question: "Find the next number in the sequence: 2, 6, 15, 31, 56, ?",
        visual: "2 → 6 → 15 → 31 → 56 → ?",
        options: [
            { text: "86", risk: 67 },
            { text: "88", risk: 33 },
            { text: "92", risk: 0 },
            { text: "96", risk: 100 }
        ]
    },
    {
        id: "q5",
        category: "creativity",
        badge: "💡 Creativity Challenge",
        question: "You need to create a unique project idea. What would you do?",
        visual: "Original idea first • AI later for refinement",
        options: [
            {
                text: "I generate my own idea first, then use AI only to refine it.",
                risk: 0
            },
            {
                text: "I combine my own idea with one AI suggestion.",
                risk: 33
            },
            {
                text: "I depend mostly on AI ideas and change a few words.",
                risk: 67
            },
            {
                text: "I copy the AI-generated idea directly.",
                risk: 100
            }
        ]
    },
    {
        id: "q6",
        category: "verification",
        badge: "🔎 Source Reliability Test",
        question: "AI gives you a citation, but the book title or author looks unfamiliar. What should you do?",
        visual: "Suspicious citation detected",
        options: [
            {
                text: "Verify whether the source actually exists before using it.",
                risk: 0
            },
            {
                text: "Search for a trusted source and replace the doubtful citation.",
                risk: 33
            },
            {
                text: "Keep the AI answer but remove the citation only.",
                risk: 67
            },
            {
                text: "Use it if the writing looks formal and academic.",
                risk: 100
            }
        ]
    },
    {
        id: "q7",
        category: "usage",
        badge: "⚠️ AI Reliance Statement",
        question: "I rely on AI even for simple tasks instead of thinking myself",
        visual: "Simple task → own thinking or direct AI?",
        options: [
            { text: "Strongly Disagree", risk: 0 },
            { text: "Disagree", risk: 33 },
            { text: "Agree", risk: 67 },
            { text: "Strongly Agree", risk: 100 }
        ]
    },
    {
        id: "q8",
        category: "critical",
        badge: "🔐 Code Logic Puzzle",
        question: "A four-digit code follows these rules: the second digit is twice the first, the third is one more than the second, the fourth equals the first plus the third, and all four digits total 18. Which code is correct?",
        visual: "d₂ = 2d₁ • d₃ = d₂ + 1 • d₄ = d₁ + d₃ • total = 18",
        options: [
            { text: "1-2-3-4", risk: 100 },
            { text: "2-4-5-7", risk: 0 },
            { text: "2-4-6-5", risk: 67 },
            { text: "3-6-7-1", risk: 33 }
        ]
    },
    {
        id: "q9",
        category: "verification",
        badge: "🧾 Evidence Check",
        question: "An AI-generated paragraph includes a statistic but no source. What should you do before using it?",
        visual: "Statistic provided • source missing",
        options: [
            {
                text: "Search for the original source and confirm the number.",
                risk: 0
            },
            {
                text: "Mention it as approximate without checking the source.",
                risk: 33
            },
            {
                text: "Use it only if AI repeats the same number again.",
                risk: 67
            },
            {
                text: "Use the statistic because the sentence sounds convincing.",
                risk: 100
            }
        ]
    },
    {
        id: "q10",
        category: "critical",
        badge: "🧠 Deep Thinking Indicator",
        question: "Using AI reduces my need to think deeply",
        visual: "Deep reasoning vs shortcut answers",
        options: [
            { text: "Strongly Disagree", risk: 0 },
            { text: "Disagree", risk: 33 },
            { text: "Agree", risk: 67 },
            { text: "Strongly Agree", risk: 100 }
        ]
    },
    {
        id: "q11",
        category: "creativity",
        badge: "🌟 Originality Test",
        question: "You are asked to create a unique presentation title. What is your approach?",
        visual: "Need an original and meaningful title",
        options: [
            {
                text: "I create my own title first, then use AI only to polish the wording.",
                risk: 0
            },
            {
                text: "I prepare two of my own titles and compare them with AI suggestions.",
                risk: 33
            },
            {
                text: "I ask AI for several titles and choose one with minor edits.",
                risk: 67
            },
            {
                text: "I use the first AI-generated title without further thinking.",
                risk: 100
            }
        ]
    },
    {
        id: "q12",
        category: "critical",
        badge: "🔍 Reasoning Evaluation",
        question: "AI says: ‘All students who use AI get better grades. Rahim uses AI, so his grades must improve.’ What is the best evaluation?",
        visual: "Check whether the conclusion is logically justified",
        options: [
            {
                text: "The conclusion is too strong because using AI alone does not guarantee better grades.",
                risk: 0
            },
            {
                text: "It is acceptable because many students use AI nowadays.",
                risk: 33
            },
            {
                text: "It is true only if Rahim studies computer science.",
                risk: 67
            },
            {
                text: "The statement must be true because AI usually gives correct help.",
                risk: 100
            }
        ]
    },
    {
        id: "q13",
        category: "usage",
        badge: "⏱️ Daily Usage Pattern",
        question: "How much time do you spend using AI daily for study?",
        visual: "Average AI study-time per day",
        options: [
            { text: "Less than 30 minutes", risk: 0 },
            { text: "30 minutes – 1 hour", risk: 33 },
            { text: "1–2 hours", risk: 67 },
            { text: "More than 2 hours", risk: 100 }
        ]
    },
    {
        id: "q14",
        category: "verification",
        badge: "📘 Conflicting Answer Check",
        question: "You get two different answers from AI for the same academic question. What is the smartest next step?",
        visual: "AI Answer A ≠ AI Answer B",
        options: [
            {
                text: "Compare both with reliable academic sources before deciding.",
                risk: 0
            },
            {
                text: "Mix both answers together without checking.",
                risk: 33
            },
            {
                text: "Use the answer AI gave most recently.",
                risk: 67
            },
            {
                text: "Use the longer answer because it sounds more detailed.",
                risk: 100
            }
        ]
    },
    {
        id: "q15",
        category: "creativity",
        badge: "🎨 Idea Generation Task",
        question: "For a short essay introduction, which approach shows the highest originality?",
        visual: "Choose the most independent creative approach",
        options: [
            {
                text: "Write your own opening idea first, then use AI only for improvement.",
                risk: 0
            },
            {
                text: "Draft your own idea and borrow one phrase from AI for style.",
                risk: 33
            },
            {
                text: "Ask AI for a full introduction and then replace a few sentences.",
                risk: 67
            },
            {
                text: "Copy the AI-generated introduction directly.",
                risk: 100
            }
        ]
    }
];

document.addEventListener("DOMContentLoaded", function () {
    initAuthSystem();
    initStudentInfoForm();
    initQuizSystem();
    initResultPage();
    initDashboardPage();
});

function isRetakeMode() {
    const urlParameters =
        new URLSearchParams(window.location.search);

    return urlParameters.get("retake") === "true";
}

function startRetakeAssessment() {
    const latestResult = getLatestResult();

    if (!latestResult || !latestResult.student) {
        return false;
    }

    const authCard =
        document.getElementById("authCard");

    const studentInfoCard =
        document.getElementById("studentInfoCard");

    const quizCard =
        document.getElementById("quizCard");

    if (!authCard || !studentInfoCard || !quizCard) {
        return false;
    }

    studentProfile = {
        email: latestResult.student.email || "",
        name: latestResult.student.name || "",
        age: latestResult.student.age || "",
        education: latestResult.student.education || ""
    };

    if (studentProfile.email) {
        localStorage.setItem(
            CURRENT_USER_KEY,
            studentProfile.email
        );
    }

    authCard.classList.add("hidden");
    studentInfoCard.classList.add("hidden");
    quizCard.classList.remove("hidden");

    currentQuestionIndex = 0;
    selectedAnswers = {};

    renderCurrentQuestion();

    window.history.replaceState(
        {},
        document.title,
        "assessment.html"
    );

    return true;
}

function initAuthSystem() {
    const loginTab =
        document.getElementById("loginTab");

    const signupTab =
        document.getElementById("signupTab");

    const loginForm =
        document.getElementById("loginForm");

    const signupForm =
        document.getElementById("signupForm");

    if (!loginTab || !signupTab || !loginForm || !signupForm) {
        return;
    }

    if (isRetakeMode() && startRetakeAssessment()) {
        return;
    }

    localStorage.removeItem(CURRENT_USER_KEY);

    loginTab.addEventListener("click", function () {
        loginTab.classList.add("active");
        signupTab.classList.remove("active");

        loginForm.classList.remove("hidden");
        signupForm.classList.add("hidden");
    });

    signupTab.addEventListener("click", function () {
        signupTab.classList.add("active");
        loginTab.classList.remove("active");

        signupForm.classList.remove("hidden");
        loginForm.classList.add("hidden");
    });

    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email =
            document.getElementById("signupEmail").value.trim();

        const password =
            document.getElementById("signupPassword").value.trim();

        const signupMessage =
            document.getElementById("signupMessage");

        if (password.length < 4) {
            signupMessage.textContent =
                "Password minimum 4 characters hote hobe.";

            signupMessage.className =
                "form-message error-message";

            return;
        }

        const users = getUsers();

        const userExists = users.find(function (user) {
            return user.email === email;
        });

        if (userExists) {
            signupMessage.textContent =
                "This email already exists. Please login.";

            signupMessage.className =
                "form-message error-message";

            return;
        }

        users.push({
            email: email,
            password: password
        });

        localStorage.setItem(
            USER_STORAGE_KEY,
            JSON.stringify(users)
        );

        signupMessage.textContent =
            "Account created successfully. Please login with your email and password.";

        signupMessage.className =
            "form-message success-message";

        signupForm.reset();

        loginTab.classList.add("active");
        signupTab.classList.remove("active");

        loginForm.classList.remove("hidden");
        signupForm.classList.add("hidden");
    });
        loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email =
            document.getElementById("loginEmail").value.trim();

        const password =
            document.getElementById("loginPassword").value.trim();

        const loginMessage =
            document.getElementById("loginMessage");

        const users = getUsers();

        const matchedUser = users.find(function (user) {
            return (
                user.email === email &&
                user.password === password
            );
        });

        if (!matchedUser) {
            loginMessage.textContent =
                "Invalid email or password.";

            loginMessage.className =
                "form-message error-message";

            return;
        }

        localStorage.setItem(
            CURRENT_USER_KEY,
            email
        );

        loginMessage.textContent =
            "Login successful.";

        loginMessage.className =
            "form-message success-message";

        showStudentInfoCard();
    });
}

function getUsers() {
    const users =
        localStorage.getItem(USER_STORAGE_KEY);

    if (!users) {
        return [];
    }

    return JSON.parse(users);
}

function showStudentInfoCard() {
    const authCard =
        document.getElementById("authCard");

    const studentInfoCard =
        document.getElementById("studentInfoCard");

    if (authCard && studentInfoCard) {
        authCard.classList.add("hidden");
        studentInfoCard.classList.remove("hidden");
    }
}

function initStudentInfoForm() {
    const studentInfoForm =
        document.getElementById("studentInfoForm");

    const educationLevel =
        document.getElementById("educationLevel");

    const otherEducationGroup =
        document.getElementById("otherEducationGroup");

    const otherEducation =
        document.getElementById("otherEducation");

    if (!studentInfoForm) {
        return;
    }

    educationLevel.addEventListener(
        "change",
        function () {
            if (educationLevel.value === "Others") {
                otherEducationGroup.classList.remove("hidden");

                otherEducation.setAttribute(
                    "required",
                    "required"
                );
            } else {
                otherEducationGroup.classList.add("hidden");

                otherEducation.removeAttribute("required");
                otherEducation.value = "";
            }
        }
    );

    studentInfoForm.addEventListener(
        "submit",
        function (event) {
            event.preventDefault();

            const selectedEducation =
                educationLevel.value === "Others"
                    ? otherEducation.value.trim()
                    : educationLevel.value;

            studentProfile = {
                email:
                    localStorage.getItem(
                        CURRENT_USER_KEY
                    ),

                name:
                    document
                        .getElementById("studentName")
                        .value.trim(),

                age:
                    document
                        .getElementById("studentAge")
                        .value.trim(),

                education:
                    selectedEducation
            };

            document
                .getElementById("studentInfoCard")
                .classList.add("hidden");

            document
                .getElementById("quizCard")
                .classList.remove("hidden");

            currentQuestionIndex = 0;
            selectedAnswers = {};

            renderCurrentQuestion();
        }
    );
}

function initQuizSystem() {
    const nextBtn =
        document.getElementById("nextQuestionBtn");

    const prevBtn =
        document.getElementById("prevQuestionBtn");

    if (!nextBtn || !prevBtn) {
        return;
    }

    nextBtn.addEventListener("click", function () {
        const currentQuestion =
            interactiveQuestions[currentQuestionIndex];

        const selected =
            document.querySelector(
                `input[name="${currentQuestion.id}"]:checked`
            );

        if (!selected) {
            alert(
                "Please select an answer before continuing."
            );

            return;
        }

        selectedAnswers[currentQuestion.id] =
            Number(selected.value);

        if (
            currentQuestionIndex <
            interactiveQuestions.length - 1
        ) {
            currentQuestionIndex++;

            renderCurrentQuestion();
        } else {
            generateFinalResult();
        }
    });

    prevBtn.addEventListener("click", function () {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;

            renderCurrentQuestion();
        }
    });
}

function renderCurrentQuestion() {
    const questionArea =
        document.getElementById("questionArea");

    if (!questionArea) {
        return;
    }

    const question =
        interactiveQuestions[currentQuestionIndex];

    document.getElementById("quizTitle").textContent =
        question.badge;

    document.getElementById(
        "currentQuestionNumber"
    ).textContent = currentQuestionIndex + 1;

    const progressPercent =
        (
            (currentQuestionIndex + 1) /
            interactiveQuestions.length
        ) * 100;

    document.getElementById(
        "quizProgressFill"
    ).style.width = progressPercent + "%";

    let optionHTML = "";

    question.options.forEach(function (option) {
        const checked =
            selectedAnswers[question.id] === option.risk
                ? "checked"
                : "";

        optionHTML += `
            <label class="fun-option wide-option">

                <input
                    type="radio"
                    name="${question.id}"
                    value="${option.risk}"
                    ${checked}
                >

                <p>${option.text}</p>

            </label>
        `;
    });

    questionArea.innerHTML = `
        <div
            class="single-question-card ${question.category}-question"
        >

            <div class="question-badge">
                ${question.badge}
            </div>

            <div class="visual-question-box">
                ${question.visual}
            </div>

            <h3>
                ${question.question}
            </h3>

            <div class="fun-options">
                ${optionHTML}
            </div>

        </div>
    `;

    const prevBtn =
        document.getElementById("prevQuestionBtn");

    const nextBtn =
        document.getElementById("nextQuestionBtn");

    prevBtn.style.visibility =
        currentQuestionIndex === 0
            ? "hidden"
            : "visible";

    if (
        currentQuestionIndex ===
        interactiveQuestions.length - 1
    ) {
        nextBtn.textContent =
            "Generate ADI Score";
    } else {
        nextBtn.textContent =
            "Next Question";
    }
}

function generateFinalResult() {
    const categoryScores = {
        usage: [],
        critical: [],
        creativity: [],
        verification: []
    };

    interactiveQuestions.forEach(function (question) {
        const risk =
            selectedAnswers[question.id];

        categoryScores[question.category].push(risk);
    });

    const usageScore =
        Math.round(
            average(categoryScores.usage)
        );

    const criticalScore =
        Math.round(
            average(categoryScores.critical)
        );

    const creativityScore =
        Math.round(
            average(categoryScores.creativity)
        );

    const verificationScore =
        Math.round(
            average(categoryScores.verification)
        );

    const finalScore =
        Math.round(
            usageScore * 0.25 +
            criticalScore * 0.25 +
            creativityScore * 0.25 +
            verificationScore * 0.25
        );

    const result = {
        id: Date.now(),

        date:
            new Date().toLocaleString(),

        student:
            studentProfile,

        score:
            finalScore,

        level:
            getDependencyLevel(finalScore),

        message:
            getResultMessage(finalScore),

        breakdown: {
            "AI Usage Behavior":
                usageScore,

            "Critical Thinking Risk":
                criticalScore,

            "Creativity Risk":
                creativityScore,

            "Lack of Verification":
                verificationScore
        },

        recommendations:
            getRecommendations(finalScore)
    };

    saveAssessmentResult(result);

    window.location.href =
        "result.html";
}

function average(numbers) {
    if (numbers.length === 0) {
        return 0;
    }

    let total = 0;

    numbers.forEach(function (number) {
        total = total + number;
    });

    return total / numbers.length;
}

function getDependencyLevel(score) {
    if (score <= 30) {
        return "Low Dependency";
    }

    if (score <= 60) {
        return "Moderate Dependency";
    }

    if (score <= 80) {
        return "High Dependency";
    }

    return "Very High Dependency";
}

function getResultMessage(score) {
    if (score <= 30) {
        return "You use AI in a balanced way and maintain independent learning behavior.";
    }

    if (score <= 60) {
        return "You use AI frequently but still show some independent thinking and verification habit.";
    }

    if (score <= 80) {
        return "You depend heavily on AI and may show reduced confidence, weak verification habit, or lower independent problem-solving ability.";
    }

    return "You show strong AI dependency and may face difficulty in independent problem-solving, deep thinking, and originality.";
}

function getRecommendations(score) {
    if (score <= 30) {
        return [
            "Continue solving academic problems independently before using AI.",

            "Use AI mainly for explanation, brainstorming, and checking understanding.",

            "Keep verifying AI-generated information from trusted academic sources."
        ];
    }

    if (score <= 60) {
        return [
            "Try to form your own answer before asking AI.",

            "Verify AI-generated responses using books, teachers, or reliable sources.",

            "Avoid direct copy-paste from AI tools.",

            "Use AI as a learning assistant, not as a replacement for your own effort."
        ];
    }

    if (score <= 80) {
        return [
            "Attempt each academic task manually before using AI support.",

            "Do not submit AI-generated answers without understanding them.",

            "Practice critical thinking questions without AI assistance.",

            "Write your own explanation after receiving AI suggestions.",

            "Set a time limit for AI usage during academic work."
        ];
    }

    return [
        "Reduce direct dependency on AI-generated answers.",

        "Read class materials before using AI tools.",

        "Discuss difficult topics with teachers or classmates.",

        "Use AI only for guidance, not for final answers.",

        "Practice writing, problem-solving, and reasoning independently every day."
    ];
}

function saveAssessmentResult(result) {
    const history =
        getAssessmentHistory();

    history.push(result);

    localStorage.setItem(
        HISTORY_STORAGE_KEY,
        JSON.stringify(history)
    );
}

function getAssessmentHistory() {
    const savedData =
        localStorage.getItem(
            HISTORY_STORAGE_KEY
        );

    if (!savedData) {
        return [];
    }

    return JSON.parse(savedData);
}

function getLatestResult() {
    const history =
        getAssessmentHistory();

    if (history.length === 0) {
        return null;
    }

    return history[history.length - 1];
}
function initResultPage() {
    const resultBox =
        document.getElementById("resultBox");

    if (!resultBox) {
        return;
    }

    const noResultBox =
        document.getElementById("noResultBox");

    const latestResult =
        getLatestResult();

    if (!latestResult) {
        noResultBox.classList.remove("hidden");
        resultBox.classList.add("hidden");

        return;
    }

    noResultBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    document.getElementById(
        "resultScore"
    ).textContent = latestResult.score;

    document.getElementById(
        "resultLevel"
    ).textContent = latestResult.level;

    document.getElementById(
        "resultMessage"
    ).textContent = latestResult.message;

    applyResultRiskStyle(
        latestResult.score
    );

    document.getElementById(
        "profileEmail"
    ).textContent =
        latestResult.student.email || "---";

    document.getElementById(
        "profileName"
    ).textContent =
        latestResult.student.name || "---";

    document.getElementById(
        "profileAge"
    ).textContent =
        latestResult.student.age || "---";

    document.getElementById(
        "profileEducation"
    ).textContent =
        latestResult.student.education || "---";

    renderBreakdown(
        latestResult.breakdown
    );

    renderRecommendations(
        latestResult.recommendations
    );

    const printBtn =
        document.getElementById("printBtn");

    if (printBtn) {
        printBtn.addEventListener(
            "click",
            function () {
                window.print();
            }
        );
    }
}

function getScoreClass(score) {
    if (score <= 30) {
        return "score-low";
    }

    if (score <= 60) {
        return "score-moderate";
    }

    if (score <= 80) {
        return "score-high";
    }

    return "score-very-high";
}

function applyResultRiskStyle(score) {
    const scoreClass =
        getScoreClass(score);

    const scoreRing =
        document.getElementById("scoreRing");

    const resultSummaryCard =
        document.getElementById(
            "resultSummaryCard"
        );

    const resultLevel =
        document.getElementById(
            "resultLevel"
        );

    const riskAlert =
        document.getElementById(
            "riskAlert"
        );

    if (scoreRing) {
        scoreRing.classList.add(
            scoreClass
        );
    }

    if (resultSummaryCard) {
        resultSummaryCard.classList.add(
            scoreClass
        );
    }

    if (resultLevel) {
        resultLevel.classList.add(
            scoreClass + "-text"
        );
    }

    if (riskAlert && score >= 61) {
        riskAlert.classList.remove("hidden");

        if (score >= 81) {
            riskAlert.classList.add(
                "risk-alert-critical"
            );

            riskAlert.textContent =
                "Critical Alert: Your ADI score indicates very high AI dependency. Immediate improvement in independent thinking, creativity, and verification habits is strongly recommended.";
        } else {
            riskAlert.classList.add(
                "risk-alert-high"
            );

            riskAlert.textContent =
                "High-Risk Warning: Your ADI score is 61 or above. Reduce direct reliance on AI and strengthen independent problem-solving and verification habits.";
        }
    }
}

/*
    Dimension color rule:

    0–60   = Normal blue
    61–80  = Red
    81–100 = Dark red
*/

function getDimensionRiskClass(value) {
    if (value >= 81) {
        return "dimension-critical";
    }

    if (value >= 61) {
        return "dimension-high";
    }

    return "dimension-normal";
}

function renderBreakdown(breakdown) {
    const breakdownContainer =
        document.getElementById(
            "breakdownContainer"
        );

    if (!breakdownContainer) {
        return;
    }

    breakdownContainer.innerHTML = "";

    Object.keys(breakdown).forEach(
        function (key) {
            const value =
                breakdown[key];

            const riskClass =
                getDimensionRiskClass(value);

            const breakdownItem =
                document.createElement("div");

            breakdownItem.className =
                "breakdown-item";

            breakdownItem.innerHTML = `
                <div class="breakdown-top">

                    <span>
                        ${key}
                    </span>

                    <span
                        class="breakdown-value ${riskClass}"
                    >
                        ${value}%
                    </span>

                </div>

                <div class="progress-bar">

                    <div
                        class="progress-fill ${riskClass}"
                        style="width: ${value}%;"
                    ></div>

                </div>
            `;

            breakdownContainer.appendChild(
                breakdownItem
            );
        }
    );
}

function renderRecommendations(recommendations) {
    const recommendationList =
        document.getElementById(
            "recommendationList"
        );

    if (!recommendationList) {
        return;
    }

    recommendationList.innerHTML = "";

    recommendations.forEach(
        function (recommendation) {
            const li =
                document.createElement("li");

            li.textContent =
                recommendation;

            recommendationList.appendChild(li);
        }
    );
}

function initDashboardPage() {
    const totalAttempts =
        document.getElementById(
            "totalAttempts"
        );

    if (!totalAttempts) {
        return;
    }

    const history =
        getAssessmentHistory();

    const averageScore =
        calculateAverageScore(history);

    const highRiskCases =
        history.filter(function (item) {
            return item.score >= 61;
        }).length;

    const latest =
        history.length > 0
            ? history[history.length - 1].score
            : 0;

    document.getElementById(
        "totalAttempts"
    ).textContent = history.length;

    const averageScoreElement =
        document.getElementById(
            "averageScore"
        );

    const highRiskElement =
        document.getElementById(
            "highRiskCases"
        );

    const latestScoreElement =
        document.getElementById(
            "latestScore"
        );

    averageScoreElement.textContent =
        averageScore;

    highRiskElement.textContent =
        highRiskCases;

    latestScoreElement.textContent =
        latest;

    const averageScoreClass =
        getScoreClass(averageScore);

    const latestScoreClass =
        getScoreClass(latest);

    averageScoreElement.classList.add(
        averageScoreClass
    );

    latestScoreElement.classList.add(
        latestScoreClass
    );

    if (
        averageScoreElement.closest(
            ".dashboard-card"
        )
    ) {
        averageScoreElement
            .closest(".dashboard-card")
            .classList.add(
                averageScoreClass + "-card"
            );
    }

    if (
        latestScoreElement.closest(
            ".dashboard-card"
        )
    ) {
        latestScoreElement
            .closest(".dashboard-card")
            .classList.add(
                latestScoreClass + "-card"
            );
    }

    if (highRiskCases > 0) {
        highRiskElement.classList.add(
            "score-high"
        );

        highRiskElement
            .closest(".dashboard-card")
            .classList.add(
                "score-high-card"
            );
    }

    renderHistoryTable(history);

    const clearHistoryBtn =
        document.getElementById(
            "clearHistoryBtn"
        );

    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener(
            "click",
            function () {
                const confirmClear =
                    confirm(
                        "Are you sure you want to clear all saved assessment history?"
                    );

                if (confirmClear) {
                    localStorage.removeItem(
                        HISTORY_STORAGE_KEY
                    );

                    location.reload();
                }
            }
        );
    }
}

function calculateAverageScore(history) {
    if (history.length === 0) {
        return 0;
    }

    let total = 0;

    history.forEach(function (item) {
        total = total + item.score;
    });

    return Math.round(
        total / history.length
    );
}

function renderHistoryTable(history) {
    const historyTableBody =
        document.getElementById(
            "historyTableBody"
        );

    if (!historyTableBody) {
        return;
    }

    if (history.length === 0) {
        historyTableBody.innerHTML = `
            <tr>
                <td colspan="7">
                    No data available.
                </td>
            </tr>
        `;

        return;
    }

    historyTableBody.innerHTML = "";

    const reversedHistory =
        [...history].reverse();

    reversedHistory.forEach(
        function (item) {
            const row =
                document.createElement("tr");

            row.innerHTML = `
                <td>
                    ${item.date}
                </td>

                <td>
                    ${item.student.email || "---"}
                </td>

                <td>
                    ${item.student.name || "---"}
                </td>

                <td>
                    ${item.student.age || "---"}
                </td>

                <td>
                    ${item.student.education || "---"}
                </td>

                <td
                    class="${getScoreClass(item.score)}-text"
                >
                    ${item.score}
                </td>

                <td
                    class="${getLevelClass(item.score)}"
                >
                    ${item.level}
                </td>
            `;

            historyTableBody.appendChild(row);
        }
    );
}

function getLevelClass(score) {
    if (score <= 30) {
        return "level-low";
    }

    if (score <= 60) {
        return "level-moderate";
    }

    if (score <= 80) {
        return "level-high";
    }

    return "level-very-high";
}