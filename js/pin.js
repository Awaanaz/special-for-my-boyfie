
const tombolAngka = document.querySelectorAll("[data-number]");
const kotakPIN = document.querySelectorAll(".pin-box");
const tombolHapus = document.getElementById("hapus");

const popup = document.getElementById("popup");
const tombolOK = document.getElementById("ok");
const tombolTutup = document.getElementById("tutup");

const pinBenar = "6626";
let pinMasuk = "";

function tampilkanPIN() {
    kotakPIN.forEach(function (kotak, index) {
        if (index < pinMasuk.length) {
            if (index === 0) {
                kotak.innerHTML = '<img src="images/icons/pac-man.png" alt="Pac-Man">';
            } else {
                kotak.innerHTML = '<img src="images/icons/star.png" alt="Bintang">';
            }
        } else {
            kotak.innerHTML = "";
        }
    });
}

function cekPIN() {
    if (pinMasuk.length === 4) {
        if (pinMasuk === pinBenar) {
            window.location.href = "start.html";
        } else {
            popup.style.display = "block";
        }

    }
}

tombolAngka.forEach(function (tombol) {
    tombol.addEventListener("click", function () {
        if (pinMasuk.length < 4) {
            pinMasuk += tombol.dataset.number;
            tampilkanPIN();
            cekPIN();
        }
    });
});

tombolHapus.addEventListener("click", function () {
    pinMasuk = pinMasuk.slice(0, -1);
    tampilkanPIN();
});

function tutupPopup() {
    popup.style.display = "none";
    pinMasuk = "";
    tampilkanPIN();
}

tombolOK.addEventListener("click", tutupPopup);
tombolTutup.addEventListener("click", tutupPopup);