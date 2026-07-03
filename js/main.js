/*==========================================
  THOSE EYES
  Version 0.1
  script.js
==========================================*/

document.addEventListener("DOMContentLoaded", () => {

    createStars();

});

/*==========================================
    STAR CREATOR
==========================================*/

function createStars() {

    const stars = document.getElementById("stars");

    const amount = 300;

    for (let i = 0; i < amount; i++) {

        const star = document.createElement("div");

        star.classList.add("star");

        const size = Math.random() * 3 + 1;

        star.style.width = size + "px";
        star.style.height = size + "px";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDuration =
            (Math.random() * 4 + 2) + "s";

        star.style.animationDelay =
            Math.random() * 5 + "s";

        stars.appendChild(star);

    }

}