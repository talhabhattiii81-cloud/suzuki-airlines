
// SUZUKI AIRLINES
// Captain Talha Welcome System

function playWelcome() {

    if (!("speechSynthesis" in window)) {
        alert("Voice announcement is not supported in this browser.");
        return;
    }

    window.speechSynthesis.cancel();

    const message = new SpeechSynthesisUtterance(
        "Welcome to Suzuki Airlines, Captain Talha."
    );

    message.lang = "en-US";
    message.rate = 0.85;
    message.pitch = 0.9;
    message.volume = 1;

    window.speechSynthesis.speak(message);
}

// Welcome sound button
document.getElementById("soundButton").addEventListener(
    "click",
    playWelcome
);

// Welcome screen button
document.getElementById("welcomeButton").addEventListener(
    "click",
    playWelcome
);

// Car details button
document.getElementById("detailsButton").addEventListener(
    "click",
    function () {

        const details = document.getElementById("detailsText");

        details.classList.toggle("show");

        if (details.classList.contains("show")) {
            this.textContent = "HIDE CAR DETAILS";
        } else {
            this.textContent = "VIEW CAR DETAILS";
        }
    }
);

// Navigate between app sections
function showSection(sectionId) {

    const section = document.getElementById(sectionId);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}
