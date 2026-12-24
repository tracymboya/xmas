
const gift = document.getElementById("gift");
const giftArea = document.getElementById("giftArea");
const surprise = document.getElementById("surprise");
const fallingLayer = document.getElementById("fallingLayer");
const ground = document.getElementById("ground");

let opened = false;

function burstHearts() {
    const hearts = ["❤️", "❤️", "💕", "💗", "💖"];

    for (let i = 0; i < 30; i++) {
        const heart = document.createElement("span");

        heart.className = "heart";
        heart.textContent = hearts[
            Math.floor(Math.random() * hearts.length)
        ];

        heart.style.left = "50%";
        heart.style.top = "45%";
        heart.style.setProperty("--x", `${Math.random() * 300 - 150}px`);
        heart.style.setProperty("--y", `${-Math.random() * 200 - 40}px`);

        giftArea.appendChild(heart);

        setTimeout(() => heart.remove(), 1800);
    }
}

gift.addEventListener("click", () => {
    if (opened) return;

    opened = true;
    gift.classList.add("open");

    burstHearts();

    setTimeout(() => {
        surprise.classList.add("show");
    }, 650);

    setTimeout(() => {
        surprise.classList.remove("show");
        gift.classList.remove("open");
        opened = false;
    }, 6500);
});

const decorations = [
    "❤️", "❤️", "💕", "💗",
    "🌸", "🌹", "🌺", "🌼",
    "🌻", "🍂", "🤎", "💮"
];

function createDecoration() {
    const item = document.createElement("span");

    item.className = "falling-item";

    const decoration = decorations[
        Math.floor(Math.random() * decorations.length)
    ];

    item.textContent = decoration;

    const left = Math.random() * 100;
    const duration = 5 + Math.random() * 4;

    item.style.left = left + "vw";
    item.style.fontSize = (16 + Math.random() * 13) + "px";
    item.style.animationDuration = duration + "s";
    item.style.setProperty("--distance", "100vh");

    fallingLayer.appendChild(item);

    setTimeout(() => {
        if (!["❤️", "💕", "💗"].includes(decoration)) {
            const fallen = document.createElement("span");

            fallen.className = "landed-flower";
            fallen.textContent = decoration;
            fallen.style.left = left + "vw";

            ground.appendChild(fallen);

            if (ground.children.length > 40) {
                ground.firstElementChild.remove();
            }
        }

        item.remove();
    }, duration * 1000);
}

setInterval(createDecoration, 650);
