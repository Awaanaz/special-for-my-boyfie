
const memories = [

    // Pasangan halaman pertama
    [
        {
            image: "images/polaroid/foto1.jpg"
        },
        {
            image: "images/polaroid/foto2.jpg"
        }
    ],

    // Pasangan halaman kedua
    [
        {
            image: "images/polaroid/foto3.jpg"
        },
        {
            image: "images/polaroid/foto4.jpg"
        }
    ],

    // Pasangan halaman ketiga
    [
        {
            image: "images/polaroid/foto5.jpg"
        },
        {
            image: "images/polaroid/foto6.jpg"
        }
    ]

];

let currentSpread = 0;
let sedangFlip = false;

const leftPage = document.getElementById("leftPage");
const rightPage = document.getElementById("rightPage");

const flipPage = document.getElementById("flipPage");
const flipFront = document.getElementById("flipFront");
const flipBack = document.getElementById("flipBack");

const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");

const pageCounter = document.getElementById("pageCounter");
const polaroidButton = document.getElementById("polaroidButton");


// Menampilkan foto pada halaman
function isiHalaman(memory) {

    return `
        <div class="page-content">
            <img src="${memory.image}" alt="Our memory">
        </div>
    `;

}


// Menampilkan pasangan halaman
function tampilkanSpread() {

    const spread = memories[currentSpread];

    leftPage.innerHTML = isiHalaman(spread[0]);

    rightPage.innerHTML = isiHalaman(spread[1]);

    pageCounter.textContent =
        `${currentSpread * 2 + 1} - ${currentSpread * 2 + 2}`;

    prevButton.disabled = currentSpread === 0;

    nextButton.disabled =
        currentSpread === memories.length - 1;

    if (currentSpread === memories.length - 1) {
        polaroidButton.style.display = "block";
    } else {
        polaroidButton.style.display = "none";
    }

}


// Membalik ke halaman berikutnya
nextButton.addEventListener("click", function () {

    if (
        currentSpread >= memories.length - 1 ||
        sedangFlip
    ) {
        return;
    }

    sedangFlip = true;

    flipFront.innerHTML = isiHalaman(
        memories[currentSpread][1]
    );

    flipBack.innerHTML = isiHalaman(
        memories[currentSpread + 1][0]
    );

    flipPage.style.display = "block";
    flipPage.className = "flip-page";

    void flipPage.offsetWidth;

    flipPage.classList.add("flip-next");

    setTimeout(function () {

        currentSpread++;

        tampilkanSpread();

        flipPage.style.display = "none";
        flipPage.className = "flip-page";

        sedangFlip = false;

    }, 900);

});


// Membalik ke halaman sebelumnya
prevButton.addEventListener("click", function () {

    if (currentSpread <= 0 || sedangFlip) {
        return;
    }

    sedangFlip = true;

    flipFront.innerHTML = isiHalaman(
        memories[currentSpread][0]
    );

    flipBack.innerHTML = isiHalaman(
        memories[currentSpread - 1][1]
    );

    flipPage.style.display = "block";
    flipPage.className = "flip-page flip-prev";

    void flipPage.offsetWidth;

    flipPage.classList.add("flip-prev");

    setTimeout(function () {

        currentSpread--;

        tampilkanSpread();

        flipPage.style.display = "none";
        flipPage.className = "flip-page";

        sedangFlip = false;

    }, 900);

});


// Menampilkan halaman pertama
tampilkanSpread();
