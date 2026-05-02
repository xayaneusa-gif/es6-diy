// 🌙 DARK MODE TOGGLE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️ Light Mode";
  } else {
    themeToggle.textContent = "🌙 Dark Mode";
  }
});


// 📂 SHOW / HIDE CODE EXAMPLES
const buttons = document.querySelectorAll(".show-code-btn");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const codeBox = btn.nextElementSibling;

    if (codeBox.style.display === "block") {
      codeBox.style.display = "none";
      btn.textContent = "Show Example";
    } else {
      codeBox.style.display = "block";
      btn.textContent = "Hide Example";
    }
  });
});


// 🧠 QUIZ LOGIC
const quizOptions = document.querySelectorAll(".quiz-option");
const quizResult = document.getElementById("quizResult");

quizOptions.forEach((option) => {
  option.addEventListener("click", () => {
    const answer = option.getAttribute("data-answer");

    if (answer === "correct") {
      quizResult.textContent = "✅ Correct! 'const' is used for fixed values.";
      quizResult.style.color = "green";
    } else {
      quizResult.textContent = "❌ Wrong! Try again.";
      quizResult.style.color = "red";
    }
  });
});


// ✨ SCROLL ANIMATION (Reveal on scroll)
const cards = document.querySelectorAll(".feature-card");

const revealOnScroll = () => {
  const triggerBottom = window.innerHeight * 0.85;

  cards.forEach((card) => {
    const cardTop = card.getBoundingClientRect().top;

    if (cardTop < triggerBottom) {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }
  });
};

// initial hidden state
cards.forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(40px)";
  card.style.transition = "all 0.6s ease";
});

window.addEventListener("scroll", revealOnScroll);


// 🎯 SMOOTH BUTTON CLICK EFFECT (extra UX)
document.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("mousedown", () => {
    btn.style.transform = "scale(0.95)";
  });

  btn.addEventListener("mouseup", () => {
    btn.style.transform = "scale(1)";
  });
});


// 🎉 BONUS: AUTO GREETING (little creative touch)
window.addEventListener("load", () => {
  setTimeout(() => {
    console.log("🚀 Welcome! Start learning ES6 like a pro!");
  }, 1000);
});
