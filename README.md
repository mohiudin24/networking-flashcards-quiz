# Networking Flashcards & Quiz

An interactive study app for networking basics, built for first-year revision: OSI model, TCP/IP, ports and subnetting.

**Built by:** Ghulam Mohiuddin, BSc (Hons) Computer Science (Cybersecurity) student at Asia Pacific University, Malaysia

**Level:** First-year beginner. HTML, CSS and JavaScript only, no frameworks, no backend, no database.

## What it does

- **Flashcards:** 12 cards covering the OSI model, TCP/IP, ports and subnetting. Click a card to flip it from question to answer, and use Previous / Next to move through the deck.
- **Quiz:** 8 multiple-choice questions, one at a time. You get instant feedback after each answer, the correct answer is highlighted if you get it wrong, and you get a score and a message at the end. A Try again button restarts the quiz.
- **Tabs:** Switch between Flashcards and Quiz at the top of the page.
- Works on phone and desktop.

## How to run it

No installation needed. Just open `index.html` in a browser, or serve the folder with Python:

```bash
python3 -m http.server 8000
```

Then open http://127.0.0.1:8000 in your browser.

## Files

- `index.html` - the page structure: tabs, the flashcard, and the quiz
- `style.css` - all the styling, including the card, the quiz buttons and the correct / wrong colours
- `script.js` - all the logic: the flashcard deck, the quiz questions, scoring and the tabs
- `README.md` - this file

## How it works

1. **Flashcards:** The cards are stored in an array of objects, each with a `topic`, a question `q` and an answer `a`. Clicking the card flips a true/false variable called `showingAnswer` and swaps the text. Next and Previous change the index, using `%` so the deck wraps around.
2. **Quiz:** The questions are stored in an array, each with `q`, four `options` and the index of the right `answer`. `showQuizQuestion()` builds a button for each option. Clicking an option calls `checkAnswer()`, which disables the buttons, marks the answer right or wrong, adds to the score if it was right, and shows the Next button.
3. **Tabs:** Clicking a tab adds the `active` class to that tab and shows one view while hiding the other with the `hidden` class.

## The flashcards cover

- OSI model: what it stands for, the 7 layers, which layer does routing
- TCP/IP: TCP vs UDP, what an IP address is for
- Ports: what a port is, HTTP 80, HTTPS 443, DNS 53, SSH 22
- Subnetting: what subnetting is, usable hosts in a /24, what a subnet mask is
- Basics: switch vs router

## What I learned building this

- Storing data in arrays of objects in JavaScript
- Creating HTML elements with `document.createElement` and `appendChild`
- Handling clicks with `addEventListener`
- Using true/false flags and counters to keep track of state
- Giving instant feedback in a quiz, and why disabling buttons after an answer matters

## For LinkedIn

**Project title:** Networking Flashcards & Quiz

**Description to paste on LinkedIn:**
Built an interactive networking study app with HTML, CSS and JavaScript only, no frameworks. It has 12 flip flashcards on the OSI model, TCP/IP, ports and subnetting, plus an 8-question quiz with instant feedback and a final score. Built to revise my own networking module and to practise JavaScript arrays, events and state.

**Skills:** HTML, CSS, JavaScript, Networking, OSI Model, TCP/IP
