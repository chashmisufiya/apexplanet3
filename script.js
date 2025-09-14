// ----- Page Navigation -----
function showPage(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById(pageId).classList.add("active");
}

function goHome() {
  showPage("home");
}

// ----- Random Pastel Background -----
const pastelColors = ["#fce4ec", "#e1f5fe", "#f3e5f5", "#e8f5e9", "#fff3e0"];
setInterval(() => {
  document.body.style.backgroundColor =
    pastelColors[Math.floor(Math.random() * pastelColors.length)];
}, 4000);

// ----- Quiz -----
const allQuestions = [
  { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyper Transfer Markup Language"], answer: 0 },
  { q: "Which tag is used to link CSS in HTML?", options: ["<link>", "<style>", "<script>", "<css>"], answer: 0 },
  { q: "Inside which HTML element do we put JavaScript?", options: ["<js>", "<javascript>", "<script>", "<code>"], answer: 2 },
  { q: "Which property is used in CSS to change text color?", options: ["font-style", "color", "text-color", "background"], answer: 1 },
  { q: "Which company developed JavaScript?", options: ["Microsoft", "Google", "Netscape", "Oracle"], answer: 2 },
  { q: "Which CSS property controls the text size?", options: ["text-size", "font-style", "font-size", "size"], answer: 2 },
  { q: "How do you write a comment in JavaScript?", options: ["<!-- comment -->", "// comment", "/* comment */", "** comment **"], answer: 1 },
  { q: "Which HTML attribute specifies an alternate text for an image?", options: ["title", "alt", "src", "longdesc"], answer: 1 }
];

let quizQuestions = [];
let currentQ = 0;
let score = 0;

function startQuiz() {
  quizQuestions = allQuestions.sort(() => 0.5 - Math.random()).slice(0, 5);
  currentQ = 0;
  score = 0;
  showPage("quiz");
  showQuestion();
}

function showQuestion() {
  const q = quizQuestions[currentQ];
  const container = document.getElementById("quiz-container");
  container.innerHTML = `<h3>${q.q}</h3>`;
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.classList.add("option");
    btn.onclick = () => checkAnswer(i, btn);
    container.appendChild(btn);
  });
  document.getElementById("next-btn").disabled = true;
}

function checkAnswer(selected, btn) {
  const q = quizQuestions[currentQ];
  const options = document.querySelectorAll(".option");

  options.forEach((b, i) => {
    b.disabled = true;
    if (i === q.answer) b.classList.add("correct");
  });

  if (selected === q.answer) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    const correctText = document.createElement("p");
    correctText.textContent = `✔ Correct Answer: ${q.options[q.answer]}`;
    correctText.style.color = "#444";
    document.getElementById("quiz-container").appendChild(correctText);
  }

  document.getElementById("next-btn").disabled = false;
}

function nextQuestion() {
  currentQ++;
  if (currentQ < quizQuestions.length) {
    showQuestion();
  } else {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    document.getElementById("quiz-container").innerHTML =
      `<h3>🎉 Quiz Completed!</h3><p>You scored ${score} / ${quizQuestions.length} (${percentage}%)</p>`;
    document.getElementById("next-btn").style.display = "none";
  }
}

// ----- Image Carousel -----
const images = [
  "https://picsum.photos/id/1015/600/400",
  "https://picsum.photos/id/1025/600/400",
  "https://picsum.photos/id/1035/600/400",
  "https://picsum.photos/id/1045/600/400",
  "https://picsum.photos/id/1055/600/400"
];
let currentImg = 0;

function startCarousel() {
  showPage("carousel");
  currentImg = 0;
  document.getElementById("carousel-image").src = images[currentImg];
}

function nextImage() {
  currentImg = (currentImg + 1) % images.length;
  document.getElementById("carousel-image").src = images[currentImg];
}

function prevImage() {
  currentImg = (currentImg - 1 + images.length) % images.length;
  document.getElementById("carousel-image").src = images[currentImg];
}

// ----- Jokes -----
function startJokes() {
  showPage("jokes");
  fetchJoke();
}

function fetchJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => {
      document.getElementById("joke-text").textContent = `${data.setup} 😂 ${data.punchline}`;
    });
}
