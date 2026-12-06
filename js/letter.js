
document.addEventListener("DOMContentLoaded", function () {

    const TOTAL_PAGES = 4;

    // Deteksi halaman aktif
    const fileName = window.location.pathname.split("/").pop();

    let currentPage = 1;

    if (fileName !== "letter.html") {
        const match = fileName.match(/letter(\d+)\.html/);

        if (match) {
            currentPage = Number(match[1]);
        }
    }

    const prevBtn = document.getElementById("prevButton");
    const nextBtn = document.getElementById("nextButton");

    console.log("Halaman aktif:", currentPage);
    console.log("Next button:", nextBtn);

    // PREVIOUS
    if (prevBtn) {
        prevBtn.style.display = currentPage === 1 ? "none" : "block";

        prevBtn.onclick = function () {
            if (currentPage > 1) {
                window.location.href =
                    currentPage === 2
                    ? "letter.html"
                    : `letter${currentPage - 1}.html`;
            }
        };
    }

    // NEXT
    if (nextBtn) {
        nextBtn.style.display =
            currentPage === TOTAL_PAGES ? "none" : "block";

        nextBtn.onclick = function () {
            if (currentPage < TOTAL_PAGES) {
                window.location.href =
                    `letter${currentPage + 1}.html`;
            }
        };
    }

});
