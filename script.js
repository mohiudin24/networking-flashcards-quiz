// Networking Flashcards & Quiz - Ghulam Mohiuddin
// Plain JavaScript, no libraries. Two parts:
//   Part 1 - flashcards: an array of cards, click to flip, Next / Previous to move
//   Part 2 - quiz: an array of questions, one at a time, instant feedback, score at the end

// ---------- Part 1: Flashcards ----------
// Each card has a topic, a question (front) and an answer (back).
var flashcards = [
  { topic: "OSI Model", q: "What does OSI stand for?", a: "Open Systems Interconnection. It is a 7-layer model that describes how data moves across a network." },
  { topic: "OSI Model", q: "Name the 7 layers of the OSI model, top to bottom.", a: "Application, Presentation, Session, Transport, Network, Data Link, Physical. Remember: All People Seem To Need Data Processing." },
  { topic: "OSI Model", q: "Which OSI layer is responsible for routing and IP addresses?", a: "Layer 3, the Network layer. Routers work at this layer." },
  { topic: "TCP/IP", q: "What does TCP/IP stand for?", a: "Transmission Control Protocol / Internet Protocol. TCP makes sure data arrives correctly, IP handles addressing and routing." },
  { topic: "TCP/IP", q: "What is the difference between TCP and UDP?", a: "TCP is reliable and checks that data arrives in order. UDP is faster but does not guarantee delivery, so it is used for video calls and gaming." },
  { topic: "TCP/IP", q: "What is an IP address used for?", a: "It identifies a device on a network, like a home address. IPv4 looks like 192.168.1.1, IPv6 is longer." },
  { topic: "Ports", q: "What is a port number?", a: "A number that tells a computer which service or app the data is for. For example, port 80 is HTTP and port 443 is HTTPS." },
  { topic: "Ports", q: "Which ports do HTTP, HTTPS, DNS and SSH use?", a: "HTTP 80, HTTPS 443, DNS 53, SSH 22." },
  { topic: "Subnetting", q: "What is subnetting?", a: "Splitting one large network into smaller networks (subnets), so traffic is organised and addresses are not wasted." },
  { topic: "Subnetting", q: "How many usable host addresses are in a /24 network?", a: "254. A /24 has 256 addresses in total, minus 1 for the network address and 1 for the broadcast address." },
  { topic: "Subnetting", q: "What is a subnet mask?", a: "A number like 255.255.255.0 that shows which part of an IP address is the network and which part is the host." },
  { topic: "Networking Basics", q: "What is the difference between a switch and a router?", a: "A switch connects devices inside one local network. A router connects different networks together, for example your home network to the internet." }
];

var cardIndex = 0;      // which card we are on
var showingAnswer = false; // false = question side, true = answer side

var cardEl = document.getElementById("flashcard");
var cardTopicEl = document.getElementById("cardTopic");
var cardTextEl = document.getElementById("cardText");
var cardCounterEl = document.getElementById("cardCounter");

function showCard() {
  // Show the question side first every time we move to a new card.
  showingAnswer = false;
  cardTopicEl.textContent = flashcards[cardIndex].topic;
  cardTextEl.textContent = flashcards[cardIndex].q;
  cardCounterEl.textContent = "Card " + (cardIndex + 1) + " of " + flashcards.length;
}

cardEl.addEventListener("click", function () {
  // Flip: if we are showing the question, show the answer, and back again.
  showingAnswer = !showingAnswer;
  cardTextEl.textContent = showingAnswer ? flashcards[cardIndex].a : flashcards[cardIndex].q;
});

document.getElementById("nextBtn").addEventListener("click", function () {
  // % keeps the index inside the deck: after the last card, go back to card 0.
  cardIndex = (cardIndex + 1) % flashcards.length;
  showCard();
});

document.getElementById("prevBtn").addEventListener("click", function () {
  cardIndex = (cardIndex - 1 + flashcards.length) % flashcards.length;
  showCard();
});

// ---------- Part 2: Quiz ----------
// Each question has the question text, 4 options, and the index of the right answer.
var quizQuestions = [
  { q: "How many layers does the OSI model have?", options: ["4", "5", "7", "9"], answer: 2 },
  { q: "Which layer of the OSI model handles IP addresses and routing?", options: ["Transport", "Network", "Data Link", "Application"], answer: 1 },
  { q: "Which port does HTTPS normally use?", options: ["80", "22", "53", "443"], answer: 3 },
  { q: "Which protocol is reliable and checks that data arrives in order?", options: ["UDP", "TCP", "ICMP", "DNS"], answer: 1 },
  { q: "What does DNS do?", options: ["Assigns IP addresses", "Turns domain names into IP addresses", "Encrypts web traffic", "Blocks viruses"], answer: 1 },
  { q: "How many usable host addresses are in a /24 network?", options: ["24", "254", "256", "512"], answer: 1 },
  { q: "Which device connects different networks together?", options: ["Switch", "Hub", "Router", "Cable"], answer: 2 },
  { q: "What does the subnet mask 255.255.255.0 mean?", options: ["The first 24 bits are the network part", "The network has 24 hosts", "The IP address is 24 bits long", "There are 24 subnets"], answer: 0 }
];

var quizIndex = 0;
var quizScore = 0;

var quizCounterEl = document.getElementById("quizCounter");
var quizQuestionEl = document.getElementById("quizQuestion");
var quizOptionsEl = document.getElementById("quizOptions");
var quizFeedbackEl = document.getElementById("quizFeedback");
var quizNextBtn = document.getElementById("quizNextBtn");
var quizBox = document.getElementById("quizBox");
var quizResult = document.getElementById("quizResult");

function showQuizQuestion() {
  var current = quizQuestions[quizIndex];
  quizCounterEl.textContent = "Question " + (quizIndex + 1) + " of " + quizQuestions.length;
  quizQuestionEl.textContent = current.q;
  quizFeedbackEl.textContent = "";
  quizFeedbackEl.className = "feedback";
  quizNextBtn.classList.add("hidden");
  quizOptionsEl.innerHTML = ""; // clear the old options

  // Create one button for each option.
  current.options.forEach(function (optionText, i) {
    var btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = optionText;
    btn.addEventListener("click", function () {
      checkAnswer(i, btn);
    });
    quizOptionsEl.appendChild(btn);
  });
}

function checkAnswer(chosen, clickedBtn) {
  var current = quizQuestions[quizIndex];
  var allBtns = quizOptionsEl.querySelectorAll(".option-btn");

  // Disable all buttons so the user can only answer once per question.
  allBtns.forEach(function (b) { b.disabled = true; });

  if (chosen === current.answer) {
    quizScore++;
    quizFeedbackEl.textContent = "Correct!";
    quizFeedbackEl.classList.add("correct");
    clickedBtn.classList.add("correct");
  } else {
    quizFeedbackEl.textContent = "Not quite. The correct answer is: " + current.options[current.answer];
    quizFeedbackEl.classList.add("wrong");
    clickedBtn.classList.add("wrong");
    // Also highlight the right answer, so the user learns from the mistake.
    allBtns[current.answer].classList.add("correct");
  }

  quizNextBtn.classList.remove("hidden");
}

quizNextBtn.addEventListener("click", function () {
  quizIndex++;
  if (quizIndex < quizQuestions.length) {
    showQuizQuestion();
  } else {
    // Quiz finished: hide the questions, show the score.
    quizBox.classList.add("hidden");
    quizResult.classList.remove("hidden");
    document.getElementById("quizScore").textContent = quizScore + " / " + quizQuestions.length;
    var message = document.getElementById("quizMessage");
    if (quizScore === quizQuestions.length) {
      message.textContent = "Perfect score! You know your networking basics.";
    } else if (quizScore >= 6) {
      message.textContent = "Great work! Revise the ones you missed with the flashcards.";
    } else if (quizScore >= 4) {
      message.textContent = "Good start. Go through the flashcards again and try once more.";
    } else {
      message.textContent = "Keep practising. The flashcards cover all of these topics.";
    }
  }
});

document.getElementById("quizRestartBtn").addEventListener("click", function () {
  // Reset everything and start again from question 1.
  quizIndex = 0;
  quizScore = 0;
  quizResult.classList.add("hidden");
  quizBox.classList.remove("hidden");
  showQuizQuestion();
});

// ---------- Tabs: switch between Flashcards and Quiz ----------
var tabCards = document.getElementById("tabCards");
var tabQuiz = document.getElementById("tabQuiz");
var cardsView = document.getElementById("cardsView");
var quizView = document.getElementById("quizView");

tabCards.addEventListener("click", function () {
  tabCards.classList.add("active");
  tabQuiz.classList.remove("active");
  cardsView.classList.remove("hidden");
  quizView.classList.add("hidden");
});

tabQuiz.addEventListener("click", function () {
  tabQuiz.classList.add("active");
  tabCards.classList.remove("active");
  quizView.classList.remove("hidden");
  cardsView.classList.add("hidden");
});

// Show the first card and the first quiz question when the page loads.
showCard();
showQuizQuestion();
