
function showSurprise() {

    document.getElementById("message").innerHTML =
        "🎂 Happy Birthday! 🎉<br>Stay Happy Always! ❤️";

}

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "falling-heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 700);

function openGift() {

    document.getElementById("gift-message").innerHTML =
        "🎉 Surprise! You are very special. ❤️ " +
        "May all your dreams come true! 🎂";

}
function openImage(src) {
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("bigImage").src = src;
}

function closeImage() {
    document.getElementById("lightbox").style.display = "none";
}
function celebrateBirthday() {
    const container = document.getElementById("confetti-container");

    const colors = [
        "#ff4081",
        "#ffeb3b",
        "#00bcd4",
        "#9c27b0",
        "#4caf50"
    ];

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement("div");

        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDelay =
            Math.random() * 2 + "s";

        container.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}
