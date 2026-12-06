
document.addEventListener("DOMContentLoaded", function () {

    // Jangan jalankan musik di halaman Song
    const currentPage = window.location.pathname;

    if (/song[123]\.html$/i.test(currentPage)) return;

    const savedTime = Number(localStorage.getItem("globalMusicTime") || 0);

    const audio = new Audio("song/Sampaijadidebu.mp3");
    audio.loop = true;
    audio.preload = "auto";

    audio.addEventListener("loadedmetadata", function () {

        audio.currentTime = Math.min(savedTime, audio.duration || 0);

        audio.play().catch(function () {
            console.log("Musik menunggu interaksi pengguna.");
        });

    });

    audio.addEventListener("timeupdate", function () {
        localStorage.setItem("globalMusicTime", audio.currentTime);
    });

    window.addEventListener("pagehide", function () {
        localStorage.setItem("globalMusicTime", audio.currentTime);
    });

    document.addEventListener("click", function () {
        if (audio.paused) {
            audio.play().catch(function () {});
        }
    }, { once: true });

});
