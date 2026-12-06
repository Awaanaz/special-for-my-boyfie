const printButton = document.getElementById("printButton");
const printedPhoto = document.getElementById("printedPhoto");
const printedImage = document.getElementById("printedImage");
const printedCaption = document.getElementById("printedCaption");
const printStatus = document.getElementById("printStatus");
const printerArea = document.querySelector(".printer-area");

const memories = [
    {
        image: "images/polaroid/2.jpg",
    },
    {
        image: "images/polaroid/5.jpg",
    },
    {
        image: "images/polaroid/4.jpg",
    },
    {
        image: "images/polaroid/7.jpg",
    },
    {
        image: "images/polaroid/1.jpg",
    },
    {
        image: "images/polaroid/3.jpg",
    }
];

let currentMemory = 0;
let sedangMencetak = false;

printButton.addEventListener("click", function () {
    if (sedangMencetak) {
        return;
    }
    sedangMencetak = true;
    const memory = memories[currentMemory];
    printedImage.src = memory.image;
    printedCaption.textContent = memory.caption;
    printButton.disabled = true;
    printButton.textContent = "PRINTING";
    printedPhoto.classList.remove("show");
    void printedPhoto.offsetWidth;
    printedPhoto.classList.add("show");
    printerArea.classList.add("has-printed");
    setTimeout(function () {
        printButton.disabled = false;
        printButton.textContent = "✦ PRINT ANOTHER ✦";
        currentMemory++;
        if (currentMemory >= memories.length) {
            currentMemory = 0;
        }
        sedangMencetak = false;
    }, 1900);

});

const memoryPopup = document.getElementById("memoryPopup");
const popupImage = document.getElementById("popupImage");
const popupCaption = document.getElementById("popupCaption");
const popupClose = document.getElementById("popupClose");

printedPhoto.addEventListener("click", function () {
    if (sedangMencetak || !printedPhoto.classList.contains("show")) {
        return;
    }
    popupImage.src = printedImage.src;
    popupCaption.textContent = printedCaption.textContent;
    memoryPopup.classList.add("active");

});

popupClose.addEventListener("click", function () {
    memoryPopup.classList.remove("active");
});

memoryPopup.addEventListener("click", function (event) {
    if (event.target === memoryPopup) {
        memoryPopup.classList.remove("active");
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        memoryPopup.classList.remove("active");
    }
});
