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
        question: "You receive an assignment today. What is your first natural reaction?",
        visual: "Assignment received → What do you do first?",
        options: [
            {
                text: "I read the task carefully and try to understand it myself before using any tool.",
                risk: 10
            },
            {
                text: "I think for a short time, then use AI to get some hints or direction.",
                risk: 35
            },
            {
                text: "I immediately ask AI to complete the task because it saves time.",
                risk: 90
            }
        ]
    },
    {
        id: "q2",
        category: "verification",
        badge: "✅ Verification Habit",
        question: "AI gives you an answer and says it is correct. What would you do before using it?",
        visual: "AI Answer: “This is correct.”",
        options: [
            {
                text: "I use it directly because the answer looks confident and well-written.",
                risk: 95
            },
            {
                text: "I check the answer with books, class notes, teachers, or reliable sources.",
                risk: 10
            },
            {
                text: "I ask AI again and use the second answer without further checking.",
                risk: 70
            }
        ]
    },
    {
        id: "q3",
        category: "usage",
        badge: "📌 AI Usage Frequency",
        question: "How often do you use AI tools for academic work?",
        visual: "Academic tasks include assignments, coding, reports, research, and exam preparation.",
        options: [
            {
                text: "I almost never use AI for academic work.",
                risk: 0
            },
            {
                text: "I use AI rarely, only when I really need support.",
                risk: 20
            },
            {
                text: "I use AI sometimes, depending on the task.",
                risk: 45
            },
            {
                text: "I use AI often for most academic tasks.",
                risk: 70
            },
            {
                text: "I use AI almost always whenever I study or complete tasks.",
                risk: 95
            }
        ]
    },
    {
        id: "q4",
        category: "critical",
        badge: "🧠 Critical Thinking Puzzle",
        question: "A student gets two different answers from AI for the same question. What is the smartest action?",
        visual: "AI Answer A ≠ AI Answer B",
        options: [
            {
                text: "Choose the answer that looks longer and more detailed.",
                risk: 75
            },
            {
                text: "Compare both answers with reliable academic sources and then decide.",
                risk: 10
            },
            {
                text: "Submit the answer that AI gave most recently.",
                risk: 85
            }
        ]
    },
    {
        id: "q5",
        category: "reliance",
        badge: "⚠️ Reliance Check",
        question: "How do you feel when you cannot use AI for academic work?",
        visual: "No AI available today.",
        options: [
            {
                text: "I can continue working confidently without AI.",
                risk: 0
            },
            {
                text: "I feel slightly uncomfortable, but I can still work.",
                risk: 25
            },
            {
                text: "I feel confused and slow without AI.",
                risk: 60
            },
            {
                text: "I feel stuck and almost unable to complete the work.",
                risk: 100
            }
        ]
    },
    {
        id: "q6",
        category: "academic",
        badge: "🎯 Healthy Learning Path",
        question: "Which learning habit sounds most responsible to you?",
        visual: "📚 Study Material + 🧠 Own Thinking + 🤖 AI Support + ✅ Verification",
        options: [
            {
                text: "I try to understand the concept first, then use AI as support.",
                risk: 10
            },
            {
                text: "I skip books and class materials and depend mostly on AI answers.",
                risk: 95
            },
            {
                text: "I copy AI answers but read them once before submitting.",
                risk: 70
            }
        ]
    },
    {
        id: "q7",
        category: "creativity",
        badge: "💡 Creativity Challenge",
        question: "You need to create a unique project idea. What would you do?",
        visual: "Create something original.",
        options: [
            {
                text: "I think of my own idea first, then use AI to improve or organize it.",
                risk: 15
            },
            {
                text: "I ask AI for a full idea and then make small changes.",
                risk: 65
            },
            {
                text: "I copy the AI-generated idea exactly because it already sounds good.",
                risk: 95
            }
        ]
    },
    {
        id: "q8",
        category: "reliance",
        badge: "📝 Copy-Paste Behavior",
        question: "When AI gives you an academic answer, what do you usually do?",
        visual: "AI-generated answer ready.",
        options: [
            {
                text: "I rewrite the answer in my own words after understanding it.",
                risk: 15
            },
            {
                text: "I change a few words but mostly keep the AI answer.",
                risk: 60
            },
            {
                text: "I copy and submit the answer without rewriting.",
                risk: 100
            }
        ]
    },
    {
        id: "q9",
        category: "critical",
        badge: "🧩 Quick Logic Puzzle",
        question: "Find the next number in the pattern: 2, 4, 8, 16, ?",
        visual: "2 → 4 → 8 → 16 → ?",
        options: [
            {
                text: "The next number is 24 because 8 is added.",
                risk: 65
            },
            {
                text: "The next number is 32 because the number is doubled each time.",
                risk: 5
            },
            {
                text: "The next number is 18 because 2 is added to 16.",
                risk: 80
            }
        ]
    },
    {
        id: "q10",
        category: "verification",
        badge: "🔎 Fake Reference Detection",
        question: "AI gives you a citation, but the book title or author looks unfamiliar. What should you do?",
        visual: "Citation found, but source looks suspicious.",
        options: [
            {
                text: "I verify whether the source actually exists before using it.",
                risk: 5
            },
            {
                text: "I use the citation because it looks academic.",
                risk: 90
            },
            {
                text: "I remove the citation but keep the AI answer unchanged.",
                risk: 60
            }
        ]
    },
    {
        id: "q11",
        category: "reliance",
        badge: "🧠 Independent Ability",
        question: "Can you complete academic tasks confidently without AI support?",
        visual: "Imagine doing your work with no AI tool available.",
        options: [
            {
                text: "Yes, I can complete my tasks confidently without AI.",
                risk: 0
            },
            {
                text: "I can complete tasks, but AI makes me feel more comfortable.",
                risk: 30
            },
            {
                text: "I struggle a lot when AI is not available.",
                risk: 75
            },
            {
                text: "I feel almost unable to complete academic tasks without AI.",
                risk: 100
            }
        ]
    },
    {
        id: "q12",
        category: "academic",
        badge: "👩‍🏫 AI vs Teacher-led Learning",
        question: "For conceptual understanding, which method works best for you?",
        visual: "Understanding concept deeply matters more than just getting an answer.",
        options: [
            {
                text: "Teacher or class explanation first, then AI for extra support.",
                risk: 10
            },
            {
                text: "Only AI explanation is enough for me.",
                risk: 85
            },
            {
                text: "I do not try to understand deeply; I only need the final answer.",
                risk: 100
            }
        ]
    },
    {
        id: "q13",
        category: "creativity",
        badge: "🌟 Originality Test",
        question: "You are asked to create a unique presentation title. What is your approach?",
        visual: "Original title required.",
        options: [
            {
                text: "I create my own title first, then use AI only to polish the wording.",
                risk: 10
            },
            {
                text: "I ask AI for many titles and select one from the list.",
                risk: 55
            },
            {
                text: "I use the first AI-generated title without thinking further.",
                risk: 90
            }
        ]
    },
    {
        id: "q14",
        category: "critical",
        badge: "⚡ Smart Order Challenge",
        question: "Which order is most responsible for academic work?",
        visual: "Choose the best learning sequence.",
        options: [
            {
                text: "Ask AI first, copy the answer, then submit it.",
                risk: 100
            },
            {
                text: "Think first, ask AI for support, verify the answer, then rewrite in your own words.",
                risk: 5
            },
            {
                text: "Ask AI, ask AI again, then submit the answer that sounds better.",
                risk: 80
            }
        ]
    },
    {
        id: "q15",
        category: "academic",
        badge: "📚 Academic Impact",
        question: "Has AI reduced your habit of reading books, notes, or class materials?",
        visual: "Books / Notes / Class Materials vs AI shortcut",
        options: [
            {
                text: "No, I still read academic materials properly.",
                risk: 0
            },
            {
                text: "A little, but I still check my class materials.",
                risk: 30
            },
            {
                text: "Yes, I often skip materials and depend on AI summaries.",
                risk: 75
            },
            {
                text: "Yes, I almost fully depend on AI instead of reading materials.",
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

function initAuthSystem() {
    const loginTab = document.getElementById("loginTab");
    const signupTab = document.getElementById("signupTab");
    const loginForm = document.getElementById("loginForm");
    const signupForm = document.getElementById("signupForm");

    if (!loginTab || !signupTab || !loginForm || !signupForm) {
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

        const email = document.getElementById("signupEmail").value.trim();
        const password = document.getElementById("signupPassword").value.trim();
        const signupMessage = document.getElementById("signupMessage");

        if (password.length < 4) {
            signupMessage.textContent = "Password minimum 4 characters hote hobe.";
            signupMessage.className = "form-message error-message";
            return;
        }

        const users = getUsers();

        const userExists = users.find(function (user) {
            return user.email === email;
        });

        if (userExists) {
            signupMessage.textContent = "This email already exists. Please login.";
            signupMessage.className = "form-message error-message";
            return;
        }

        users.push({
            email: email,
            password: password
        });

        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(users));

        signupMessage.textContent = "Account created successfully. Please login with your email and password.";
        signupMessage.className = "form-message success-message";

        signupForm.reset();

        loginTab.classList.add("active");
        signupTab.classList.remove("active");
        loginForm.classList.remove("hidden");
        signupForm.classList.add("hidden");
    });

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value.trim();
        const loginMessage = document.getElementById("loginMessage");

        const users = getUsers();

        const matchedUser = users.find(function (user) {
            return user.email === email && user.password === password;
        });

        if (!matchedUser) {
            loginMessage.textContent = "Invalid email or password.";
            loginMessage.className = "form-message error-message";
            return;
        }

        localStorage.setItem(CURRENT_USER_KEY, email);

        loginMessage.textContent = "Login successful.";
        loginMessage.className = "form-message success-message";

        showStudentInfoCard();
    });
}

function getUsers() {
    const users = localStorage.getItem(USER_STORAGE_KEY);

    if (!users) {
        return [];
    }

    return JSON.parse(users);
}

function showStudentInfoCard() {
    const authCard = document.getElementById("authCard");
    const studentInfoCard = document.getElementById("studentInfoCard");

    if (authCard && studentInfoCard) {
        authCard.classList.add("hidden");
        studentInfoCard.classList.remove("hidden");
    }
}

function initStudentInfoForm() {
    const studentInfoForm = document.getElementById("studentInfoForm");
    const educationLevel = document.getElementById("educationLevel");
    const otherEducationGroup = document.getElementById("otherEducationGroup");
    const otherEducation = document.getElementById("otherEducation");

    if (!studentInfoForm) {
        return;
    }

    educationLevel.addEventListener("change", function () {
        if (educationLevel.value === "Others") {
            otherEducationGroup.classList.remove("hidden");
            otherEducation.setAttribute("required", "required");
        } else {
            otherEducationGroup.classList.add("hidden");
            otherEducation.removeAttribute("required");
            otherEducation.value = "";
        }
    });

    studentInfoForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const selectedEducation = educationLevel.value === "Others"
            ? otherEducation.value.trim()
            : educationLevel.value;

        studentProfile = {
            email: localStorage.getItem(CURRENT_USER_KEY),
            name: document.getElementById("studentName").value.trim(),
            age: document.getElementById("studentAge").value.trim(),
            education: selectedEducation
        };

        document.getElementById("studentInfoCard").classList.add("hidden");
        document.getElementById("quizCard").classList.remove("hidden");

        currentQuestionIndex = 0;
        selectedAnswers = {};

        renderCurrentQuestion();
    });
}

function initQuizSystem() {
    const nextBtn = document.getElementById("nextQuestionBtn");
    const prevBtn = document.getElementById("prevQuestionBtn");

    if (!nextBtn || !prevBtn) {
        return;
    }

    nextBtn.addEventListener("click", function () {
        const currentQuestion = interactiveQuestions[currentQuestionIndex];
        const selected = document.querySelector(`input[name="${currentQuestion.id}"]:checked`);

        if (!selected) {
            alert("Please select an answer before continuing.");
            return;
        }

        selectedAnswers[currentQuestion.id] = Number(selected.value);

        if (currentQuestionIndex < interactiveQuestions.length - 1) {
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
    const questionArea = document.getElementById("questionArea");

    if (!questionArea) {
        return;
    }

    const question = interactiveQuestions[currentQuestionIndex];

    document.getElementById("quizTitle").textContent = question.badge;
    document.getElementById("currentQuestionNumber").textContent = currentQuestionIndex + 1;

    const progressPercent = ((currentQuestionIndex + 1) / interactiveQuestions.length) * 100;
    document.getElementById("quizProgressFill").style.width = progressPercent + "%";

    let optionHTML = "";

    question.options.forEach(function (option) {
        const checked = selectedAnswers[question.id] === option.risk ? "checked" : "";

        optionHTML += `
            <label class="fun-option wide-option">
                <input type="radio" name="${question.id}" value="${option.risk}" ${checked}>
                <p>${option.text}</p>
            </label>
        `;
    });

    questionArea.innerHTML = `
        <div class="single-question-card">
            <div class="question-badge">${question.badge}</div>

            <div class="visual-question-box">${question.visual}</div>

            <h3>${question.question}</h3>

            <div class="fun-options">
                ${optionHTML}
            </div>
        </div>
    `;

    const prevBtn = document.getElementById("prevQuestionBtn");
    const nextBtn = document.getElementById("nextQuestionBtn");

    prevBtn.style.visibility = currentQuestionIndex === 0 ? "hidden" : "visible";

    if (currentQuestionIndex === interactiveQuestions.length - 1) {
        nextBtn.textContent = "Generate ADI Score";
    } else {
        nextBtn.textContent = "Next Question";
    }
}

function generateFinalResult() {
    const categoryScores = {
        usage: [],
        reliance: [],
        verification: [],
        critical: [],
        creativity: [],
        academic: []
    };

    interactiveQuestions.forEach(function (question) {
        const risk = selectedAnswers[question.id];
        categoryScores[question.category].push(risk);
    });

    const usageScore = average(categoryScores.usage);
    const relianceScore = average(categoryScores.reliance);
    const verificationScore = average(categoryScores.verification);
    const criticalScore = average(categoryScores.critical);
    const creativityScore = average(categoryScores.creativity);
    const academicScore = average(categoryScores.academic);

    const finalScore =
        usageScore * 0.20 +
        relianceScore * 0.25 +
        verificationScore * 0.20 +
        criticalScore * 0.15 +
        creativityScore * 0.10 +
        academicScore * 0.10;

    const roundedScore = Math.round(finalScore);

    const result = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        student: studentProfile,
        score: roundedScore,
        level: getDependencyLevel(roundedScore),
        message: getResultMessage(roundedScore),
        breakdown: {
            "AI Usage Behavior": Math.round(usageScore),
            "Reliance on AI": Math.round(relianceScore),
            "Lack of Verification": Math.round(verificationScore),
            "Critical Thinking Risk": Math.round(criticalScore),
            "Creativity Risk": Math.round(creativityScore),
            "Academic Impact": Math.round(academicScore)
        },
        recommendations: getRecommendations(roundedScore)
    };

    saveAssessmentResult(result);

    window.location.href = "result.html";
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
        return "You use AI as a supportive learning tool while maintaining independent thinking and verification habits.";
    }

    if (score <= 60) {
        return "You use AI regularly, but your dependency level is still manageable with stronger verification and independent learning practices.";
    }

    if (score <= 80) {
        return "Your result indicates a high dependency risk. Excessive reliance on AI may affect critical thinking, creativity, and conceptual understanding.";
    }

    return "Your result indicates very high AI dependency. You should reduce direct reliance on AI and strengthen independent academic effort.";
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
    const history = getAssessmentHistory();

    history.push(result);

    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
}

function getAssessmentHistory() {
    const savedData = localStorage.getItem(HISTORY_STORAGE_KEY);

    if (!savedData) {
        return [];
    }

    return JSON.parse(savedData);
}

function getLatestResult() {
    const history = getAssessmentHistory();

    if (history.length === 0) {
        return null;
    }

    return history[history.length - 1];
}

function initResultPage() {
    const resultBox = document.getElementById("resultBox");

    if (!resultBox) {
        return;
    }

    const noResultBox = document.getElementById("noResultBox");
    const latestResult = getLatestResult();

    if (!latestResult) {
        noResultBox.classList.remove("hidden");
        resultBox.classList.add("hidden");
        return;
    }

    noResultBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    document.getElementById("resultScore").textContent = latestResult.score;
    document.getElementById("resultLevel").textContent = latestResult.level;
    document.getElementById("resultMessage").textContent = latestResult.message;

    document.getElementById("profileEmail").textContent = latestResult.student.email || "---";
    document.getElementById("profileName").textContent = latestResult.student.name || "---";
    document.getElementById("profileAge").textContent = latestResult.student.age || "---";
    document.getElementById("profileEducation").textContent = latestResult.student.education || "---";

    renderBreakdown(latestResult.breakdown);
    renderRecommendations(latestResult.recommendations);

    const printBtn = document.getElementById("printBtn");

    if (printBtn) {
        printBtn.addEventListener("click", function () {
            window.print();
        });
    }
}

function renderBreakdown(breakdown) {
    const breakdownContainer = document.getElementById("breakdownContainer");

    if (!breakdownContainer) {
        return;
    }

    breakdownContainer.innerHTML = "";

    Object.keys(breakdown).forEach(function (key) {
        const value = breakdown[key];

        const breakdownItem = document.createElement("div");
        breakdownItem.className = "breakdown-item";

        breakdownItem.innerHTML = `
            <div class="breakdown-top">
                <span>${key}</span>
                <span>${value}%</span>
            </div>

            <div class="progress-bar">
                <div class="progress-fill" style="width: ${value}%;"></div>
            </div>
        `;

        breakdownContainer.appendChild(breakdownItem);
    });
}

function renderRecommendations(recommendations) {
    const recommendationList = document.getElementById("recommendationList");

    if (!recommendationList) {
        return;
    }

    recommendationList.innerHTML = "";

    recommendations.forEach(function (recommendation) {
        const li = document.createElement("li");
        li.textContent = recommendation;
        recommendationList.appendChild(li);
    });
}

function initDashboardPage() {
    const totalAttempts = document.getElementById("totalAttempts");

    if (!totalAttempts) {
        return;
    }

    const history = getAssessmentHistory();

    const averageScore = calculateAverageScore(history);

    const highRiskCases = history.filter(function (item) {
        return item.score >= 61;
    }).length;

    const latest = history.length > 0 ? history[history.length - 1].score : 0;

    document.getElementById("totalAttempts").textContent = history.length;
    document.getElementById("averageScore").textContent = averageScore;
    document.getElementById("highRiskCases").textContent = highRiskCases;
    document.getElementById("latestScore").textContent = latest;

    renderHistoryTable(history);

    const clearHistoryBtn = document.getElementById("clearHistoryBtn");

    if (clearHistoryBtn) {
        clearHistoryBtn.addEventListener("click", function () {
            const confirmClear = confirm("Are you sure you want to clear all saved assessment history?");

            if (confirmClear) {
                localStorage.removeItem(HISTORY_STORAGE_KEY);
                location.reload();
            }
        });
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

    return Math.round(total / history.length);
}

function renderHistoryTable(history) {
    const historyTableBody = document.getElementById("historyTableBody");

    if (!historyTableBody) {
        return;
    }

    if (history.length === 0) {
        historyTableBody.innerHTML = `
            <tr>
                <td colspan="7">No data available.</td>
            </tr>
        `;

        return;
    }

    historyTableBody.innerHTML = "";

    const reversedHistory = [...history].reverse();

    reversedHistory.forEach(function (item) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${item.date}</td>
            <td>${item.student.email || "---"}</td>
            <td>${item.student.name || "---"}</td>
            <td>${item.student.age || "---"}</td>
            <td>${item.student.education || "---"}</td>
            <td>${item.score}</td>
            <td class="${getLevelClass(item.score)}">${item.level}</td>
        `;

        historyTableBody.appendChild(row);
    });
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