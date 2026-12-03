

const openButton = document.getElementById("open-letter");
const envelope = document.querySelector(".envelope");

const welcomeSection = document.getElementById("welcome");
const homeSection = document.getElementById("home");


openButton.addEventListener("click", function() {

    if (!envelope.classList.contains("open")) {

        envelope.classList.add("open");
        openButton.textContent = "Enter Kiky's World 🌷";

    } else {

        openButton.textContent = "Entering... ❤️";

        setTimeout(function() {

            welcomeSection.style.display = "none";
            homeSection.style.display = "block";

        }, 1200);

    }

});


// ENTER THE WEBSITE

openButton.addEventListener("click", function() {

    if (envelope.classList.contains("open")) {

        openButton.textContent = "Entering... ❤️";

        setTimeout(function() {

            welcomeSection.style.display = "none";
            homeSection.style.display = "block";

        }, 1200);

    }

});


// INTERACTIVE FLOWER GARDEN

const flowers = document.querySelectorAll(".flower");

const flowerMessage = document.getElementById("flower-message");

flowers.forEach(function(flower) {

    flower.addEventListener("click", function() {

        const message = flower.dataset.message;

        flowerMessage.innerHTML = `
            <p>${message}</p>
        `;

    });

});

// ANNIVERSARY LETTER

const anniversaryButton = document.getElementById("open-anniversary-letter");
const anniversaryEnvelope = document.querySelector(".anniversary-envelope");

if (anniversaryButton && anniversaryEnvelope) {
    anniversaryButton.addEventListener("click", function() {

        anniversaryEnvelope.classList.toggle("open");

        if (anniversaryEnvelope.classList.contains("open")) {
            anniversaryButton.textContent = "Close your letter 💗";
        } else {
            anniversaryButton.textContent = "Open your letter 💌";
        }

    });
}

// RANDOM SURPRISE MESSAGES

const surpriseButton = document.getElementById("surprise-button");
const surpriseMessage = document.getElementById("surprise-message");

const surpriseMessages = [
    "I hope you know how special you are to me, Kiky ❤️",
    "Never forget that you deserve all the beautiful things life has to offer.",
    "I hope today gives you a hundred reasons to smile.",
    "I'm genuinely grateful that our paths crossed.",
    "You make even the most ordinary moments feel special.",
    "Keep being your wonderful, silly, amazing self 😭❤️",
    "Here's a reminder that someone is always rooting for you."
];

if (surpriseButton && surpriseMessage) {
    surpriseButton.addEventListener("click", function() {
        const randomIndex = Math.floor(Math.random() * surpriseMessages.length);

        surpriseMessage.textContent = surpriseMessages[randomIndex];
    });
}