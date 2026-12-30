
let currentPage = 0;

const pages = document.querySelectorAll(".page");

function openBook() {
    document.getElementById("welcome").classList.remove("active");
    document.getElementById("book").classList.add("active");
    showPage(0);
}

function showPage(number) {
    if (number < 0 || number >= pages.length) return;

    pages.forEach(page => {
        page.classList.remove("active");
    });

    pages[number].classList.add("active");
    currentPage = number;

    document.getElementById("pageNumber").innerText =
        `${number + 1} / ${pages.length}`;
}

function nextPage() {
    if (currentPage < pages.length - 1) {
        showPage(currentPage + 1);
    }
}

function previousPage() {
    if (currentPage > 0) {
        showPage(currentPage - 1);
    }
}

// Open birthday letter
let letterOpened = false;

function openLetter() {
    const letter = document.getElementById("letter");

    letter.classList.add("show");

    if (letterOpened) return;
    letterOpened = true;

    const message =
        "I hope this birthday brings you happiness, peace and beautiful memories. Thank you for being such a wonderful person. May all your dreams slowly become reality. Always keep smiling and shining. Happy Birthday! ♡";

    let i = 0;

    const typing = document.getElementById("typing");

    const timer = setInterval(() => {
        typing.textContent += message[i];
        i++;

        if (i >= message.length) {
            clearInterval(timer);
        }
    }, 40);
}

// Little love messages
function showLove(message) {
    document.getElementById("loveMessage").innerText = message;
}

// Final birthday surprise
function finalSurprise() {
    document.getElementById("book").classList.remove("active");
    document.getElementById("final").classList.add("active");

    // Confetti celebration
    for (let i = 0; i < 70; i++) {
        const confetti = document.createElement("div");

        confetti.innerHTML = ["✨", "💙", "🌸", "♡"][i % 4];

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-30px";
        confetti.style.fontSize = "20px";
        confetti.style.zIndex = "10";

        document.body.appendChild(confetti);

        confetti.animate([
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            {
                transform: `translateY(110vh) rotate(${Math.random()*720}deg)`,
                opacity: 0
            }
        ], {
            duration: 3000 + Math.random() * 3000
        });

        setTimeout(() => confetti.remove(), 6500);
    }
}

// Replay
function restart() {
    document.getElementById("final").classList.remove("active");
    document.getElementById("book").classList.add("active");

    showPage(0);
}

// Background music
function toggleMusic() {
    const music = document.getElementById("music");

    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}
