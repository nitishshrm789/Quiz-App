// Quiz Questions Database
const quizQuestions = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: 2,
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
  },
  {
    question: "Who wrote 'Romeo and Juliet'?",
    options: [
      "Charles Dickens",
      "William Shakespeare",
      "Jane Austen",
      "Mark Twain",
    ],
    correctAnswer: 1,
  },
  {
    question: "What is the largest ocean on Earth?",
    options: [
      "Atlantic Ocean",
      "Indian Ocean",
      "Arctic Ocean",
      "Pacific Ocean",
    ],
    correctAnswer: 3,
  },
  {
    question: "In which year did the Titanic sink?",
    options: ["1912", "1915", "1920", "1905"],
    correctAnswer: 0,
  },
  {
    question: "What is the chemical symbol for Gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correctAnswer: 2,
  },
  {
    question: "Which country is home to the kangaroo?",
    options: ["New Zealand", "Australia", "South Africa", "Brazil"],
    correctAnswer: 1,
  },
  {
    question: "What is the smallest prime number?",
    options: ["1", "2", "3", "5"],
    correctAnswer: 1,
  },
  {
    question: "Who is known as the 'Father of Computers'?",
    options: ["Alan Turing", "Charles Babbage", "Steve Jobs", "Bill Gates"],
    correctAnswer: 1,
  },
  {
    question: "What is the speed of light?",
    options: ["300,000 m/s", "150,000 m/s", "450,000 m/s", "100,000 m/s"],
    correctAnswer: 0,
  },
];

// Quiz State Variables
let currentQuestion = 0;
let score = 0;
let userAnswers = [];
let answered = false;

// Initialize Quiz
function startQuiz() {
  currentQuestion = 0;
  score = 0;
  userAnswers = new Array(quizQuestions.length).fill(null);
  answered = false;

  showScreen("quizScreen");
  loadQuestion();
}

// Load Question
function loadQuestion() {
  const question = quizQuestions[currentQuestion];
  document.getElementById("question").textContent = question.question;

  // Check if this question was already answered
  const wasAnswered = userAnswers[currentQuestion] !== null;
  answered = wasAnswered;

  // Load options
  question.options.forEach((option, index) => {
    const btn = document.getElementById(`option${index}`);
    btn.textContent = option;
    btn.classList.remove("selected", "correct", "incorrect");
    btn.disabled = false;

    // If question was already answered, show previous selection and disable
    if (wasAnswered) {
      const userAnswerIndex = userAnswers[currentQuestion];
      btn.disabled = true;
      
      if (index === userAnswerIndex) {
        btn.classList.add("selected");
      }
      
      if (index === question.correctAnswer) {
        btn.classList.add("correct");
      } else if (index === userAnswerIndex && userAnswerIndex !== question.correctAnswer) {
        btn.classList.add("incorrect");
      }
    }
  });

  // Update progress
  updateProgress();

  updateNavigationButtons();
}

// Select Answer
function selectAnswer(index) {
  if (answered) return;

  const question = quizQuestions[currentQuestion];
  userAnswers[currentQuestion] = index;
  answered = true;

  // Show correct/incorrect
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach((btn, btnIndex) => {
    btn.disabled = true;
    if (btnIndex === question.correctAnswer) {
      btn.classList.add("correct");
    } else if (btnIndex === index && index !== question.correctAnswer) {
      btn.classList.add("incorrect");
    }
  });

  // Update score
  if (index === question.correctAnswer) {
    score++;
  }

  updateScore();
  updateNavigationButtons();
}

// Next Question
function nextQuestion() {
  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showResults();
  }
}

// Previous Question
function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
}

// Update Progress Bar
function updateProgress() {
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
  document.getElementById("progressFill").style.width = progress + "%";
  document.getElementById("questionNumber").textContent = `${
    currentQuestion + 1
  }/${quizQuestions.length}`;
}

// Update Score Display
function updateScore() {
  document.getElementById("scoreDisplay").textContent = `Score: ${score}`;
}

// Update Navigation Buttons
function updateNavigationButtons() {
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  // Show/hide previous button
  if (currentQuestion > 0) {
    prevBtn.style.display = "block";
  } else {
    prevBtn.style.display = "none";
  }

  // Update next button text
  if (currentQuestion === quizQuestions.length - 1) {
    nextBtn.textContent = "Finish Quiz";
  } else {
    nextBtn.textContent = "Next Question";
  }

  // Disable next button if not answered
  nextBtn.disabled = !answered;
}

// Show Results
function showResults() {
  const percentage = Math.round((score / quizQuestions.length) * 100);

  document.getElementById(
    "finalScore"
  ).textContent = `${score}/${quizQuestions.length}`;
  document.getElementById("percentageScore").textContent = `${percentage}%`;
  document.getElementById(
    "statsText"
  ).textContent = `You answered ${score} question${
    score !== 1 ? "s" : ""
  } correctly out of ${quizQuestions.length}`;

  // Set result message based on percentage
  let message = "";
  if (percentage === 100) {
    message = "Perfect Score! You are a Quiz Master! 🏆";
  } else if (percentage >= 80) {
    message = "Excellent! Outstanding performance! 🌟";
  } else if (percentage >= 60) {
    message = "Good job! You did well! 👍";
  } else if (percentage >= 40) {
    message = "Not bad! Keep practicing! 📚";
  } else {
    message = "Keep learning! You'll do better next time! 💪";
  }

  document.getElementById("resultMessage").textContent = message;

  showScreen("resultsScreen");
}

// Restart Quiz
function restartQuiz() {
  startQuiz();
}

// Show Specific Screen
function showScreen(screenId) {
  const screens = document.querySelectorAll(".screen");
  screens.forEach((screen) => {
    screen.classList.remove("active");
  });
  document.getElementById(screenId).classList.add("active");
}
