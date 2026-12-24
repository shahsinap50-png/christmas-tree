const decorations = document.getElementById("decorations");

let lightsOn = true;
let treeStyle = 0;

const trees = ["🎄", "🌲", "🎄"];

function addDecoration(item) {
    const ornament = document.createElement("span");

    ornament.className = "tree-ornament";
    ornament.textContent = item;

    // Random position on the tree
const y = 10 + Math.random() * 75;
const maxWidth = 10 + (y * 0.32);
const x = 50 + (Math.random() * 2 - 1) * maxWidth;

    ornament.style.left = x + "%";
    ornament.style.top = y + "%";

    ornament.onclick = () => ornament.remove();

    document.getElementById("treeDecorations")
        .appendChild(ornament);
}

function toggleLights() {
    lightsOn = !lightsOn;

    document.querySelector(".tree").style.animation =
        lightsOn ? "treeGlow 3s infinite alternate" : "none";

    document.querySelectorAll(".decoration").forEach(item => {
        item.style.opacity = lightsOn ? "1" : "0.25";
    });
}

function changeTree() {
    treeStyle = (treeStyle + 1) % trees.length;
    document.querySelector(".layer").textContent = trees[treeStyle];
}

function resetTree() {
    document.getElementById("treeDecorations").innerHTML = "";
    lightsOn = true;
    treeStyle = 0;

    document.querySelector(".layer").textContent = "🎄";

    document.querySelector(".tree").style.animation =
        "treeGlow 3s infinite alternate";
}
// Falling snow animation
for (let i = 0; i < 45; i++) {
    const snow = document.createElement("div");

    snow.textContent = "❄";
    snow.style.position = "fixed";
    snow.style.left = Math.random() * 100 + "vw";
    snow.style.top = "-20px";
    snow.style.color = "white";
    snow.style.fontSize = (10 + Math.random() * 15) + "px";
    snow.style.opacity = Math.random();
    snow.style.pointerEvents = "none";
    snow.style.zIndex = "10";
    snow.style.animation = 'snowfall ${5 + Math.random() * 8}s linear infinite';
    snow.style.animationDelay = Math.random() * 8 + "s";

    document.body.appendChild(snow);
}
function addColoredBall() {
    const color = document.getElementById("colorPicker").value;

    const ball = document.createElement("span");
    ball.className = "decoration";
    ball.textContent = "●";
    ball.style.color = color;
    ball.style.textShadow = '0 0 15px ${color}';

    decorations.appendChild(ball);
}
let musicOn = false;
const music = new Audio("jingle.mp3");

music.loop = true;
music.volume = 0.3;

function toggleMusic() {
    if (musicOn) {
        music.pause();
        musicOn = false;
    } else {
        music.play().then(() => {
            musicOn = true;
        }).catch(() => {
            alert("Music file not found!");
        });
    }
}