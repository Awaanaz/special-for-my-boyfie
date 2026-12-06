const progress = document.getElementById("loadingProgress");
const percent = document.getElementById("loadingPercent");
const loadingText = document.getElementById("loadingText");
const halamanTujuan = sessionStorage.getItem("halamanTujuan");

let angka = 0;

const loading = setInterval(function () {
    angka++;
    progress.style.width = angka + "%";
    percent.textContent = angka + "%";
    if (angka >= 100) {
        clearInterval(loading);
        loadingText.textContent = "YIPII SUDA SELESAII!";
        setTimeout(function () {
            if (halamanTujuan) {
                window.location.href = halamanTujuan;
            } else {
                window.location.href = "pin.html";
            }
        }, 500);
    }
}, 30);