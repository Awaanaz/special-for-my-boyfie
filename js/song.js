
document.addEventListener("DOMContentLoaded", function () {

    const songs = [
        { audio: "song1-music", vinyl: "vinylButton" },
        { audio: "song2-music", vinyl: "vinyl2Button" },
        { audio: "song3-music", vinyl: "vinyl3Button" }
    ];

    songs.forEach(function (item) {

        const audio = document.getElementById(item.audio);
        const vinyl = document.getElementById(item.vinyl);

        if (!audio || !vinyl) return;

        vinyl.addEventListener("click", function () {

            if (audio.paused) {

                document.querySelectorAll("audio").forEach(function (other) {
                    if (other !== audio) {
                        other.pause();
                    }
                });

                audio.play()
                    .then(function () {
                        vinyl.classList.add("playing");

                        localStorage.setItem("currentSong", audio.querySelector("source").src);
                        localStorage.setItem("currentTime", audio.currentTime);
                        localStorage.setItem("isPlaying", "true");
                    })
                    .catch(function (error) {
                        console.log("Musik gagal diputar:", error);
                    });

            } else {

                audio.pause();
                vinyl.classList.remove("playing");
                localStorage.setItem("isPlaying", "false");

            }

        });

        audio.addEventListener("timeupdate", function () {
            localStorage.setItem("currentTime", audio.currentTime);
        });

        window.addEventListener("pagehide", function () {
            if (!audio.paused) {
                localStorage.setItem("currentTime", audio.currentTime);
            }
        });

        audio.addEventListener("ended", function () {
            vinyl.classList.remove("playing");
            localStorage.setItem("isPlaying", "false");
        });

        audio.addEventListener("pause", function () {
            vinyl.classList.remove("playing");
        });

    });

});
