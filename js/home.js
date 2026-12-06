const daftarHadiah = document.querySelectorAll(".gift-card");

daftarHadiah.forEach(function (hadiah) {

    hadiah.addEventListener("click", function () {

        const halaman = hadiah.dataset.page;

        sessionStorage.setItem("halamanTujuan", halaman);

        window.location.href = "loading.html";

    });

});