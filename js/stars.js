/*=========================================
    STARS.JS
=========================================*/

function createStars() {

    const starsContainer = document.getElementById("stars");

    const STAR_COUNT = 500;

    for (let i = 0; i < STAR_COUNT; i++) {

        const star = document.createElement("div");

        star.className = "star";

        // Random size
        const size = Math.random() * 2.5 + 1;

        // Random position
        const x = Math.random() * window.innerWidth;

        const y = Math.random() * window.innerHeight;

        // Random brightness
        const opacity = Math.random();

        // Random animation speed
        const duration = Math.random() * 4 + 2;

        star.style.width = `${size}px`;
        star.style.height = `${size}px`;

        star.style.left = `${x}px`;
        star.style.top = `${y}px`;

        star.style.opacity = opacity;

        star.style.animationDuration = `${duration}s`;

        starsContainer.appendChild(star);

    }

}