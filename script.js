
const scenes = document.querySelectorAll(".scene");

const openingEnvelope = document.getElementById("openingEnvelope");
const openInvitation = document.getElementById("openInvitation");
const continueInvitation = document.getElementById("continueInvitation");

const finalEnvelope = document.getElementById("finalEnvelope");
const finalSeal = document.getElementById("finalSeal");
const replayButton = document.getElementById("replayButton");

const blowCandles = document.getElementById("blowCandles");
const cakeContinue = document.getElementById("cakeContinue");
const wishMessage = document.getElementById("wishMessage");

function showScene(sceneNumber) {
    scenes.forEach(function(scene) {
        scene.classList.remove("active");
    });

    scenes[sceneNumber].classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* OPENING ENVELOPE */

openInvitation.addEventListener("click", function() {
    if (!openingEnvelope.classList.contains("opened")) {
        openingEnvelope.classList.add("opened");
        openInvitation.classList.add("hidden-seal");
    }
});

/* CONTINUE FROM THE FIRST LETTER */

continueInvitation.addEventListener("click", function() {
    if (openingEnvelope.classList.contains("opened")) {
        showScene(1);
    }
});

/* MOVE THROUGH THE INVITATION SECTIONS */

document.querySelectorAll(".next-button").forEach(function(button) {
    button.addEventListener("click", function() {
        const currentScene = button.closest(".scene");
        const currentIndex = Array.from(scenes).indexOf(currentScene);

        if (currentIndex >= 0 && currentIndex < scenes.length - 1) {
            showScene(currentIndex + 1);
        }
    });
});

/* BLOW OUT THE THREE CANDLES */

blowCandles.addEventListener("click", function() {
    const flames = document.querySelectorAll(".plain-flame");

    flames.forEach(function(flame) {
        flame.classList.add("flame-off");
    });

    wishMessage.textContent =
        "Your wish is made! May your day be filled with happiness and magic.";

    wishMessage.style.color = "#a77a35";

    blowCandles.classList.add("hidden");
    cakeContinue.classList.remove("hidden");
});

/* CONTINUE TO THE FINAL ENVELOPE */

cakeContinue.addEventListener("click", function() {
    showScene(5);
});

/* OPEN FINAL THANK-YOU ENVELOPE */

finalSeal.addEventListener("click", function() {
    if (!finalEnvelope.classList.contains("opened")) {
        finalEnvelope.classList.add("opened");
        finalSeal.classList.add("hidden-seal");
    }
});

/* REPLAY THE WHOLE INVITATION */

replayButton.addEventListener("click", function() {
    openingEnvelope.classList.remove("opened");
    openInvitation.classList.remove("hidden-seal");

    finalEnvelope.classList.remove("opened");
    finalSeal.classList.remove("hidden-seal");

    const flames = document.querySelectorAll(".plain-flame");

    flames.forEach(function(flame) {
        flame.classList.remove("flame-off");
    });

    wishMessage.textContent = "Make a wish and blow out the candles!";
    wishMessage.style.color = "";

    blowCandles.classList.remove("hidden");
    cakeContinue.classList.add("hidden");

    showScene(0);
});
