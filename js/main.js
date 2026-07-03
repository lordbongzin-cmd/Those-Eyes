/*=========================================
    THOSE EYES
    main.js
=========================================*/

const intro = document.getElementById("intro");
const giftScene = document.getElementById("giftScene");
const giftBox = document.getElementById("giftBox");

const openGift = document.getElementById("openGift");

const letterSection = document.getElementById("letterSection");
const continueBtn = document.getElementById("continueBtn");

const cakeSection = document.getElementById("cakeSection");
const celebrateBtn = document.getElementById("celebrate");

const music = document.getElementById("music");

const stars = document.getElementById("stars");

/*=========================================
    CREATE STARS
=========================================*/

function createStars(){

    const amount = 350;

    for(let i = 0; i < amount; i++){

        const star = document.createElement("div");

        star.classList.add("star");

        const size = Math.random()*3+1;

        star.style.width = size + "px";
        star.style.height = size + "px";

        star.style.left = Math.random()*100 + "%";
        star.style.top = Math.random()*100 + "%";

        star.style.opacity = Math.random();

        star.style.animationDuration =
            (Math.random()*4+2)+"s";

        stars.appendChild(star);

    }

}

/*=========================================
    START WEBSITE
=========================================*/

window.onload = () => {

    createStars();

    setTimeout(() => {

        intro.classList.add("hide");

        setTimeout(()=>{

            intro.style.display="none";

            giftScene.classList.remove("hidden");
            giftScene.classList.add("show");

        },800);

    },4000);

};

/*=========================================
    OPEN GIFT
=========================================*/

openGift.addEventListener("click", () => {

    // Disable button after first click
    openGift.disabled = true;

    // Open lid
    giftBox.classList.add("open");

    // Try playing music
    if (music) {

        music.volume = 0.35;

        music.play().catch(() => {
            console.log("Music couldn't autoplay.");
        });

    }

    // Wait for opening animation
    setTimeout(() => {

        giftScene.classList.remove("show");
        giftScene.classList.add("hide");

        setTimeout(() => {

            giftScene.style.display = "none";

            letterSection.style.display = "flex";
            letterSection.classList.add("show");

        },800);

    },1800);

});

/*=========================================
    CONTINUE TO CAKE
=========================================*/

continueBtn.addEventListener("click", () => {

    letterSection.classList.remove("show");
    letterSection.classList.add("hide");

    setTimeout(() => {

        letterSection.style.display = "none";

        cakeSection.style.display = "flex";
        cakeSection.classList.add("show");

    },800);

});

/*=========================================
    CELEBRATION
=========================================*/

celebrateBtn.addEventListener("click", () => {

    launchCelebration();

});

/*=========================================
    CONFETTI
=========================================*/

function launchCelebration(){

    // First burst
    confetti({
        particleCount:180,
        spread:120,
        origin:{ y:0.6 }
    });

    // Left side
    setTimeout(()=>{

        confetti({
            particleCount:120,
            angle:60,
            spread:80,
            origin:{x:0}
        });

    },500);

    // Right side
    setTimeout(()=>{

        confetti({
            particleCount:120,
            angle:120,
            spread:80,
            origin:{x:1}
        });

    },900);

    showFinalMessage();

}

/*=========================================
    FINAL MESSAGE
=========================================*/

function showFinalMessage(){

    setTimeout(()=>{

        cakeSection.innerHTML = `

            <div class="cake">🎂</div>

            <h1
            style="
                font-family:'Cormorant Garamond',serif;
                font-size:3rem;
                margin-top:20px;
            ">
                Happy Birthday Sharon ❤️
            </h1>

            <p
            style="
                margin-top:20px;
                max-width:700px;
                line-height:2;
                font-size:1.15rem;
                padding:20px;
            ">

            I hope today leaves you with beautiful
            memories, endless laughter,
            and reminds you just how special you are.

            <br><br>

            Thank you for the smiles,
            your incredible humor,
            and those beautiful eyes
            I'll always remember.

            <br><br>

            Have the happiest birthday.

            </p>

            <h2
            style="
                margin-top:30px;
                color:#FFD48A;
                font-family:'Cormorant Garamond',serif;
            ">
                — Lord_Bongzin🫰❤️
            </h2>

        `;

    },2000);

}

/*=========================================
    SIMPLE FIREWORK EFFECT
=========================================*/

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize",()=>{

    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;

});

function random(min,max){

    return Math.random()*(max-min)+min;

}

function drawFirework(){

    const x=random(100,canvas.width-100);
    const y=random(80,canvas.height/2);

    for(let i=0;i<35;i++){

        const angle=(Math.PI*2/35)*i;

        const length=random(20,80);

        ctx.beginPath();

        ctx.moveTo(x,y);

        ctx.lineTo(

            x+Math.cos(angle)*length,

            y+Math.sin(angle)*length

        );

        ctx.strokeStyle=`hsl(${Math.random()*360},100%,70%)`;

        ctx.lineWidth=2;

        ctx.stroke();

    }

    setTimeout(()=>{

        ctx.clearRect(0,0,canvas.width,canvas.height);

    },250);

}

setInterval(drawFirework,1500);