
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

const message = document.getElementById("constellation-message");
const closeButton = document.getElementById("close-message");

let stars = [];
let tulipStars = [];
let starsClickable = false;
const clickablePoints = [
    // Blossom
    4, 8, 12, 14, 19, 22,

    // Stem
    25, 27,

    // Leaves
    32, 35, 39, 43
];
const starMessages = {
    4: {
        title: "Starstruck",
        text: "From the day i met you, hehehe, sinabi ko sa sarili ko ito na yon, di ka na nawala sa isip ko ikaw kasi e."
    },

    8: {
        title: "Steady",
        text: "Kahit na ano mang mangyari, magiba man ang mundo, isa lang ang hindi magbabago, kundi ang paghanga at pagmamahal ko sayo :)."
    },

    12: {
        title: "The Brightest Point",
        text: "Even among the countless stars, you shine the brightest"
    },

    14: {
        title: "A Quiet Kind of Beauty",
        text: "In the moments we shared and the memories i cherish live a kind of beauty that cannot be explained"
    },

    19: {
        title: "Pray",
        text: " I always include you in my prayers, finding strength knowing that God's plan is better."
    },
  
    22: {
        title: "A Small Thought",
        text: "I hope you find reasons to smile, even on the ordinary days, Evem when the sky is gray."
    },

    25: {
        title: "Growing in faith",
        text: "I pray that God keeps guiding you towards His will, and that with your life others may see Him."
    },

    27: {
        title: "Stay Rooted",
        text: "May you always have something good to hold on to, wherever life takes you."
    },

    32: {
        title: "A Little Sunshine",
        text: "I hope the little things bring you happiness, especially when you least expect them."
    },

    35: {
        title: "Take Your Time",
        text: "You don't have to have everything figured out. You're allowed to grow at your own pace."
    },

    39: {
        title: "Always there",
        text: "I hope that whenever you need someone to talk to, you consider me a part of the choices."
    },

    43: {
        title: "For You",
        text: "May your days have more warmth, more laughter, and more reasons to look forward to tomorrow, Merry Christmas Diane! "
    }
};
/** @type {number[][]} */
let tulipPaths = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    createStars();
    createTulip();
}

function createStars() {
    stars = [];

    const numberOfStars = 360;

    const colors = [
        "#F3E9DC",
        "#C98F9F",
        "#E8BFC8",
        "#C99B62"
    ];

    for (let i = 0; i < numberOfStars; i++) {
        stars.push({
            driftX: (Math.random() - 0.5) * 0.12,
            driftY: (Math.random() - 0.5) * 0.12,
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5 + 0.3,
            alpha: Math.random(),
            speed: Math.random() * 0.015 + 0.003,
            color: colors[
                Math.floor(Math.random() * colors.length)
            ]
        });
    }
}

function createTulip() {

    const isDesktop = canvas.width >= 768;

const width = isDesktop
    ? Math.min(canvas.width * 0.62, 520)
    : Math.min(canvas.width * 0.88, 380);

const height = isDesktop
    ? Math.min(canvas.height * 0.56, 420)
    : Math.min(canvas.height * 0.46, 350);

const centerX = canvas.width / 2;

const centerY = canvas.height * (
    isDesktop ? 0.62 : 0.65
);

    // Each point represents a star.
    // X controls left and right.
    // Y controls up and down.

    const points = [

        // 0-8: Left side of the blossom
        [0.12, -0.08],
        [0.03, -0.15],
        [-0.02, -0.29],
        [0.02, -0.44],
        [0.10, -0.53],
        [0.16, -0.49],
        [0.17, -0.37],
        [0.14, -0.23],
        [0.20, -0.10],

        // 9-15: Middle petal
        [0.17, -0.10],
        [0.19, -0.27],
        [0.23, -0.45],
        [0.29, -0.55],
        [0.35, -0.50],
        [0.36, -0.37],
        [0.32, -0.21],
        [0.17, -0.05],

        // 16-23: Right outer petal
        [0.25, -0.09],
        [0.34, -0.19],
        [0.43, -0.32],
        [0.50, -0.37],
        [0.51, -0.24],
        [0.44, -0.10],
        [0.34, -0.04],
        [0.17, -0.04],

        // 24-28: Curved stem
        [0.17, 0.02],
        [0.14, 0.14],
        [0.04, 0.27],
        [-0.10, 0.40],
        [-0.23, 0.53],

        // 29-35: Narrow upper leaf
        [-0.12, 0.25],
        [-0.25, 0.13],
        [-0.35, -0.04],
        [-0.35, -0.16],
        [-0.30, -0.10],
        [-0.20, 0.08],
        [-0.12, 0.25],

        // 36-44: Long sweeping leaf
        
        [-0.02, 0.31],
        [0.15, 0.25],
        [0.33, 0.17],
        [0.47, 0.10],
        [0.42, 0.22],
        [0.27, 0.31],
        [0.08, 0.37],
        [-0.20, 0.42],

        // 45-48: Small surrounding stars
        [-0.22, -0.43],
        [0.40, -0.46],
        [0.54, -0.15],
        [-0.10, 0.20],
    ];

    
tulipPaths = [

    // Left petal
    [9, 16, 0, 1, 2, 3, 4, 5],
    [5, 6, 7, 9],

    // Middle petal
    [7, 9, 10, 11, 12],
    [12, 13, 14, 15, 16],

    // Right petal
    [15, 16, 17, 18, 19],
    [19, 20, 21, 22, 23],

    // Curved stem
    [22, 23, 24, 25, 26, 27, 48],
    [27, 28, 29,],

    // Left leaf
    [ 30, 31, 32],
    [32, 33, 34, 35, 48],

    // Right leaf
    [36, 37, 38, 39, 40],
    [40, 41, 42, 43, 28]
];

    tulipStars = points.map((point, index) => {

        return {
            x: centerX + point[0] * width,
            y: centerY + point[1] * height,

            radius: clickablePoints.includes(index)
    ? 3.5 + Math.random() * 0.5
    : Math.random() * 1.2 + 1.5,

            phase: Math.random() * Math.PI * 2,

            color: index <= 23
                ? (index % 3 === 0 ? "#E8BFC8" : "#C98F9F")
                : "#1E8449",
            index:index,
            clickable: clickablePoints.includes(index)
        };
    });
}

function DRAWAHHHHH() {

    stars.forEach(star => {

        star.alpha += star.speed;
        star.x += star.driftX;
star.y += star.driftY;


if (star.x < 0) star.x = canvas.width;
if (star.x > canvas.width) star.x = 0;

if (star.y < 0) star.y = canvas.height;
if (star.y > canvas.height) star.y = 0;
        if (star.alpha >= 1 || star.alpha <= 0.2) {
            star.speed *= -1;
        }

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = star.color;
        ctx.globalAlpha = star.alpha;
        ctx.fill();
    });

    ctx.globalAlpha = 1;
}

function drawTulip() {

    // Draw the constellation's connecting lines.

    ctx.lineWidth = 1;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    // Radiating glow centered on the actual tulip blossom

const petalStars = tulipStars.slice(0, 24);

const minX = Math.min(...petalStars.map(star => star.x));
const maxX = Math.max(...petalStars.map(star => star.x));

const minY = Math.min(...petalStars.map(star => star.y));
const maxY = Math.max(...petalStars.map(star => star.y));

const glowX = (minX + maxX) / 2;
const glowY = (minY + maxY) / 2;

const glowRadius = Math.max(maxX - minX, maxY - minY) * 0.58;

const petalGlow = ctx.createRadialGradient(
    glowX, glowY, 2,
    glowX, glowY, glowRadius
);

petalGlow.addColorStop(0, "rgba(232, 191, 200, 0.42)");
petalGlow.addColorStop(0.35, "rgba(201, 143, 159, 0.25)");
petalGlow.addColorStop(0.7, "rgba(201, 143, 159, 0.10)");
petalGlow.addColorStop(1, "rgba(201, 143, 159, 0)");

ctx.save();
ctx.globalCompositeOperation = "screen";
ctx.fillStyle = petalGlow;

ctx.beginPath();
ctx.arc(glowX, glowY, glowRadius, 0, Math.PI * 2);
ctx.fill();

ctx.restore();
  
    tulipPaths.forEach(path => {

        ctx.beginPath();

        path.forEach((pointIndex, i) => {

            const star = tulipStars[pointIndex];

            if (i === 0) {
                ctx.moveTo(star.x, star.y);
            } else {
                ctx.lineTo(star.x, star.y);
            }
        });

        ctx.strokeStyle = "#C98F9F";
        ctx.globalAlpha = 0.92;
        ctx.stroke();
    });

    ctx.globalAlpha = 2;

    // Draw the stars themselves.

    // Draw the stars themselves.

tulipStars.forEach(star => {

    const glow = (
        Math.sin(Date.now() * 0.0015 + star.phase) + 1
    ) / 2;

    if (star.clickable) {

        // Outer pulsing halo
        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            7 + glow * 3,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = star.color;
        ctx.globalAlpha = 0.10 + glow * 0.12;
        ctx.fill();

        // Inner glow
        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            4 + glow * 1.5,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = star.color;
        ctx.globalAlpha = 0.25 + glow * 0.2;
        ctx.fill();

        // Main clickable star
        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.radius + glow * 1.5,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "#F3E9DC";
        ctx.globalAlpha = 0.85 + glow * 0.15;

        ctx.shadowBlur = 24 + glow * 10;
        ctx.shadowColor = "#E8BFC8";

        ctx.fill();

    } else {

        // Ordinary constellation stars

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.radius + glow * 1.1,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = star.color;
        ctx.globalAlpha = 0.7 + glow * 0.3;

        ctx.shadowBlur = 7;
        ctx.shadowColor = star.color;

        ctx.fill();
    }

});

ctx.globalAlpha = 1;
ctx.shadowBlur = 0;

}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawNebula();
    DRAWAHHHHH();
    drawTulip();

    requestAnimationFrame(animateStars);
}

function drawNebula() {
    const time = Date.now() * 0.0003;

    ctx.save();
    ctx.globalCompositeOperation = "screen";

    // Violet nebula
    const violetX = canvas.width * (0.25 + Math.sin(time) * 0.12);
    const violetY = canvas.height * (0.35 + Math.cos(time * 0.7) * 0.08);

    const violet = ctx.createRadialGradient(
        violetX, violetY, 5,
        violetX, violetY,
        canvas.width * 0.65
    );

    violet.addColorStop(0, "rgba(112, 91, 180, 0.24)");
    violet.addColorStop(0.4, "rgba(91, 75, 145, 0.13)");
    violet.addColorStop(1, "rgba(91, 75, 145, 0)");

    ctx.fillStyle = violet;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Dusty pink nebula
    const pinkX = canvas.width * (0.75 + Math.sin(time * 0.7) * 0.10);
    const pinkY = canvas.height * (0.65 + Math.cos(time * 0.5) * 0.07);

    const pink = ctx.createRadialGradient(
        pinkX, pinkY, 5,
        pinkX, pinkY,
        canvas.width * 0.55
    );

    pink.addColorStop(0, "rgba(201, 110, 155, 0.20)");
    pink.addColorStop(0.4, "rgba(201, 143, 159, 0.10)");
    pink.addColorStop(1, "rgba(201, 143, 159, 0)");

    ctx.fillStyle = pink;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Faint blue cosmic cloud
    const blue = ctx.createRadialGradient(
        canvas.width * 0.5,
        canvas.height * 0.15,
        5,
        canvas.width * 0.5,
        canvas.height * 0.15,
        canvas.width * 0.5
    );

    blue.addColorStop(0, "rgba(75, 130, 165, 0.12)");
    blue.addColorStop(1, "rgba(75, 130, 165, 0)");

    ctx.fillStyle = blue;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.restore();
}
/** @param {PointerEvent} event */
document.addEventListener("pointerdown", function(event) {

    if (!starsClickable) return;

    const rect = canvas.getBoundingClientRect();

    const touchX = event.clientX - rect.left;
    const touchY = event.clientY - rect.top;

    let foundStar = null;

    tulipStars.forEach(star => {

        if (!star.clickable) return;

        const distance = Math.hypot(
            touchX - star.x,
            touchY - star.y
        );

        if (distance < 40) {
            foundStar = star;
        }
    });

    if (foundStar !== null) {

        const selectedMessage = starMessages[foundStar.index];

        // Prevent another star from being clicked
        starsClickable = false;

        messageTitle.textContent = selectedMessage.title;
        messageDescription.textContent = selectedMessage.text;

        message.classList.remove("hidden");

        message.classList.remove("popup-open");
        void message.offsetWidth;

        message.classList.add("popup-open");
    }
});


const messageTitle = document.getElementById("message-title");
const messageDescription = document.getElementById("message-description");

closeButton.addEventListener("click", function() {

    message.classList.remove("popup-open");
    message.classList.add("hidden");

    // Wait before allowing another star to be clicked
    setTimeout(function() {
        starsClickable = true;
    }, 1000);

});

window.addEventListener("resize", resizeCanvas);

const enterButton = document.getElementById("enter-universe");
const landingPage = document.getElementById("landing-page");

/** @type {HTMLAudioElement} */
const backgroundMusic = document.getElementById("background-music");
enterButton.addEventListener("click", function() {

    landingPage.classList.add("leaving");

    // Start music silently during the transition
    backgroundMusic.volume = 0;

    backgroundMusic.play().then(function() {

        // Wait until the landing page disappears
        setTimeout(function() {

            // Gradually increase the volume
            let volume = 0;

            const fadeIn = setInterval(function() {

                volume += 0.001;

                if (volume >= 0.20) {
                    volume = 0.20;
                    clearInterval(fadeIn);
                }

                backgroundMusic.volume = volume;

            }, 100);

        }, 1400);

    }).catch(function(/** @type {Error} */ error) {
        console.log("Audio playback could not start:", error);
    });

    setTimeout(function() {
        landingPage.classList.add("hidden");
    }, 1400);

    setTimeout(function() {
        starsClickable = true;
    }, 1500);

});
resizeCanvas();
animateStars();
/* =================================
   LETTER PAGE INTERACTIONS
================================= */

const openLetterPageButton =
    document.getElementById("open-letter-page");

const letterPage =
    document.getElementById("letter-page");

const envelopeStage =
    document.getElementById("envelope-stage");

const envelopeButton =
    document.getElementById("open-envelope");

const envelopeInstruction =
    document.getElementById("envelope-instruction");

// Navigate to the final letter page

openLetterPageButton.addEventListener("click", function() {

    starsClickable = false;

    letterPage.classList.remove("hidden");

    void letterPage.offsetWidth;

    letterPage.classList.add("visible");

});

// Open the envelope

envelopeButton.addEventListener("click", function() {

    if (envelopeStage.classList.contains("opened")) {
        return;
    }

    envelopeStage.classList.add("opened");

    envelopeButton.setAttribute(
        "aria-label",
        "Letter opened"
    );

    envelopeInstruction.textContent =
        "A little something written just for you.";

});
// Return to the constellation

document.getElementById("back-to-constellation")
    .addEventListener("click", () => {

        const letterPage = document.getElementById("letter-page");

        letterPage.classList.add("hidden");
        letterPage.classList.remove("visible");
    });