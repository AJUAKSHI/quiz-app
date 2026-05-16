const questions = [
  {
    question: "What is 2 + 2 ?",
    options: ["1", "4", "7", "6 "],
    correct: "4",
  },
  {
    question: "What colour is the sky ?",
    options: ["Blue", "Red", "Green", "Yellow"],
    correct: "Blue",
  },
  {
    question: "What colour is the leaf ?",
    options: ["Blue", "Red", "Green", "Yellow"],
    correct: "Green",
  },
  {
    question: "What colour is water ?",
    options: ["Blue", "Red", "Green", "Yellow"],
    correct: "Blue",
  },
  {
    question: "What is 2 - 2 ?",
    options: ["0", "4", "7", "6 "],
    correct: "0",
  },
];
let currentIndex = 0;
let score = 0;
function showQuestion() {
  const current = questions[currentIndex]; //add question
  document.getElementById("question-counter").innerHTML=`Question: ${currentIndex+1}/${questions.length}`;
  document.getElementById("question-text").innerHTML = current.question; //updation question div
  document.getElementById("options-container").innerHTML = ""; //empty options
  current.options.forEach(function (option) {
    const btn = document.createElement("button"); //options button
    btn.classList.add("option-btn");
    btn.textContent = option;
    document.getElementById("options-container").appendChild(btn); //appending to options-container
    btn.addEventListener("click", () => {
      //adding click function
      if (option === current.correct) {
        btn.classList.add("correct");
        score++;
      } else {
        btn.classList.add("wrong");
      }
      document.querySelectorAll(".option-btn").forEach(function (b) {
        //disable other options once clicked
        b.disabled = true;
      });
    });
  });
}

const nextBtn = document.getElementById("next-btn");
nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= questions.length) {
    document.getElementById("question-text").innerHTML = "Quiz Done";
    document.getElementById("options-container").innerHTML = "";
    document.getElementById("score-display").innerHTML =
      `Your Score: ${score} / ${questions.length}`;
    nextBtn.style.display = "none";
    document.getElementById("reset-btn").style.display = "block";
  } else {
    showQuestion();
  }
});

const resetBtn = document.getElementById("reset-btn");
resetBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  showQuestion();
  document.getElementById("next-btn").style.display = "block";
  resetBtn.style.display = "none";
  document.getElementById("score-display").innerHTML = "";
});

showQuestion();
