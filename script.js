document.getElementById("dependencyForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const studentName = document.getElementById("studentName").value;
  const education = document.getElementById("education").value;
  const learningMethod = document.getElementById("learningMethod").value;

  const f1 = Number(document.getElementById("aiUsage").value);
  const f2 = Number(document.getElementById("reliance").value);
  const f3 = Number(document.getElementById("deepThinking").value);
  const c = Number(document.getElementById("confidence").value);
  const v = Number(document.getElementById("verification").value);

  const dependencyScore = f1 + f2 + f3 + (5 - c) + (5 - v);

  let level = "";
  let suggestion = "";

  if (dependencyScore <= 9) {
    level = "Low AI Dependency";
    suggestion = "You are using AI in a balanced way. Keep verifying AI-generated answers and continue practicing independent problem-solving.";
  } 
  else if (dependencyScore <= 14) {
    level = "Moderate AI Dependency";
    suggestion = "Your AI usage is moderate. Try to solve problems yourself first, then use AI as a supportive learning tool.";
  } 
  else if (dependencyScore <= 19) {
    level = "High AI Dependency";
    suggestion = "You may be depending too much on AI. Try to reduce AI usage for simple tasks and verify answers from teachers, books, or trusted sources.";
  } 
  else {
    level = "Very High AI Dependency";
    suggestion = "Your dependency level is very high. You should focus more on independent thinking, manual problem-solving, and regular verification of AI-generated content.";
  }

  document.getElementById("resultName").innerText = studentName;
  document.getElementById("resultEducation").innerText = education;
  document.getElementById("resultLearning").innerText = learningMethod;
  document.getElementById("scoreValue").innerText = dependencyScore;
  document.getElementById("dependencyLevel").innerText = level;
  document.getElementById("suggestion").innerText = suggestion;

  document.getElementById("resultBox").classList.remove("hidden");

  document.getElementById("resultBox").scrollIntoView({
    behavior: "smooth"
  });
});