
document.addEventListener("DOMContentLoaded", function () {

    if (document.getElementById("falling-stars")) return;

    const style = document.createElement("style");

    style.textContent = `
        #falling-stars {
            position: fixed;
            inset: 0;
            overflow: hidden;
            pointer-events: none;
            z-index: 9999;
        }

        .falling-star {
            position: absolute;
            top: -30px;
            color: #ffffff;
            font-family: monospace;
            text-shadow: 0 0 8px #9bbcff;
            animation: star-fall linear forwards;
            user-select: none;
        }

        @keyframes star-fall {
            0% {
                transform: translate(0, -20px) rotate(0deg);
                opacity: 0;
            }

            10% {
                opacity: 0.9;
            }

            90% {
                opacity: 0.8;
            }

            100% {
                transform: translate(var(--drift), 105vh) rotate(180deg);
                opacity: 0;
            }
        }
    `;

    document.head.appendChild(style);

    const container = document.createElement("div");
    container.id = "falling-stars";
    document.body.appendChild(container);

    function createStar() {
        const star = document.createElement("span");

        star.className = "falling-star";
        star.textContent = Math.random() > 0.5 ? "✦" : "✧";

        star.style.left = Math.random() * 100 + "vw";
        star.style.fontSize = (Math.random() * 10 + 8) + "px";
        star.style.animationDuration = (Math.random() * 5 + 6) + "s";
        star.style.setProperty(
            "--drift",
            (Math.random() * 100 - 50) + "px"
        );

        container.appendChild(star);

        star.addEventListener("animationend", function () {
            star.remove();
        });
    }

    for (let i = 0; i < 12; i++) {
        setTimeout(createStar, i * 300);
    }

    setInterval(createStar, 450);

});
