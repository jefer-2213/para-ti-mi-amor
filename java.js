// Sorpresa del botón
document.getElementById("btnSurprise").addEventListener("click", () => {
    document.getElementById("surpriseText").classList.remove("hidden");
});

// corazones flotando
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    const size = Math.random() * 20 + 20;
    heart.style.fontSize = size + "px";
    heart.style.left = Math.random() * window.innerWidth + "px";
    document.querySelector(".hearts-container").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}

setInterval(createHeart, 500);
