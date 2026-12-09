const stratagems = [
    // Support Weapons
    { name: "Machine Gun", arrows: ["down", "left", "down", "up", "right"] },
    { name: "Anti-Materiel Rifle", arrows: ["down", "left", "right", "up", "down"] },
    { name: "Stalwart", arrows: ["down", "left", "down", "up", "up", "left"] },
    { name: "Expendable Anti-Tank", arrows: ["down", "down", "left", "up", "right"] },
    { name: "Recoilless Rifle", arrows: ["down", "left", "right", "right", "left"] },
    { name: "Flamethrower", arrows: ["down", "left", "up", "down", "up"] },
    { name: "Autocannon", arrows: ["down", "left", "down", "up", "up", "right"] },
    { name: "Heavy Machine Gun", arrows: ["down", "left", "up", "down", "down"] },
    { name: "Airburst Rocket Launcher", arrows: ["down", "up", "up", "left", "right"] },
    { name: "Commando", arrows: ["down", "left", "up", "down", "right"] },
    { name: "Railgun", arrows: ["down", "right", "down", "up", "left", "right"] },
    { name: "Spear", arrows: ["down", "down", "up", "down", "down"] },
    { name: "W.A.S.P. Launcher", arrows: ["down", "down", "up", "down", "right"] },
    { name: "Grenade Launcher", arrows: ["down", "left", "up", "left", "down"] },
    { name: "Laser Cannon", arrows: ["down", "left", "down", "up", "left"] },
    { name: "Arc Thrower", arrows: ["down", "right", "down", "up", "left", "left"] },
    { name: "Quasar Cannon", arrows: ["down", "down", "up", "left", "right"] },

    // Backpacks & Vehicles
    { name: "Jump Pack", arrows: ["down", "up", "up", "down", "up"] },
    { name: "Supply Pack", arrows: ["down", "left", "down", "up", "up", "down"] },
    { name: "Guard Dog", arrows: ["down", "up", "left", "up", "right", "right"] },
    { name: "Ballistic Shield Backpack", arrows: ["down", "left", "down", "down", "up", "left"] },
    { name: "Shield Generator Pack", arrows: ["down", "up", "left", "right", "left", "right"] },
    { name: "Guard Dog", arrows: ["down", "up", "left", "up", "right", "down"] },
    { name: "Rover", arrows:["down", "up", "left", "up", "right", "right"] },
    { name: "Patriot Exosuit", arrows: ["left", "down", "right", "up", "left", "down", "down"] },
    { name: "Emancipator Exosuit", arrows: ["left", "down", "right", "up", "left", "down", "up"] },
    { name: "Fast Recon Vehicle", arrows: ["left", "down", "right", "down", "right", "down", "up"] },

    // Orbital Strikes
    { name: "Orbital Gatling Barrage", arrows: ["right", "down", "left", "up", "up"] },
    { name: "Orbital Airburst Strike", arrows: ["right", "right", "right"] },
    { name: "Orbital 120MM HE Barrage", arrows: ["right", "right", "down", "left", "right", "down"] },
    { name: "Orbital 380MM HE Barrage", arrows: ["right", "down", "up", "up", "left", "down", "down"] },
    { name: "Orbital Walking Barrage", arrows: ["right", "down", "right", "down", "right", "down"] },
    { name: "Orbital Laser", arrows: ["right", "down", "up", "right", "down"] },
    { name: "Orbital Napalm Barrage", arrows: ["right", "right", "down", "left", "right", "up"] },
    { name: "Orbital Railcannon Strike", arrows: ["right", "up", "down", "down", "right"] },
    { name: "Orbital Precision Strike", arrows: ["right", "right", "up"] },
    { name: "Orbital Gas Strike", arrows: ["right", "right", "down", "right"] },
    { name: "Orbital EMS Strike", arrows: ["right", "right", "left", "down"] },
    { name: "Orbital Smoke Strike", arrows: ["right", "right", "down", "up"] },

    // Eagle Strikes
    { name: "Eagle Strafing Run", arrows: ["up", "right", "right"] },
    { name: "Eagle Airstrike", arrows: ["up", "right", "down", "right"] },
    { name: "Eagle Gas Airstrike", arrows: ["up", "right", "left", "right"]},
    { name: "Eagle Cluster Bomb", arrows: ["up", "right", "down", "down", "right"] },
    { name: "Eagle Napalm Airstrike", arrows: ["up", "right", "down", "up"] },
    { name: "Eagle Smoke Strike", arrows: ["up", "right", "up", "down"] },
    { name: "Eagle 110MM Rocket Pods", arrows: ["up", "right", "up", "left"] },
    { name: "Eagle 500kg Bomb", arrows: ["up", "right", "down", "down", "down"] },

    // Defensive & Sentries
    { name: "HMG Emplacement", arrows: ["down", "up", "left", "right", "right", "left"] },
    { name: "Shield Generator Relay", arrows: ["down", "down", "left", "right", "left", "right"] },
    { name: "Tesla Tower", arrows: ["down", "up", "right", "up", "left", "right"] },
    { name: "Anti-Personnel Minefield", arrows: ["down", "left", "up", "right"] },
    { name: "Incendiary Mines", arrows: ["down", "left", "left", "down"] },
    { name: "Anti-Tank Mines", arrows: ["down", "left", "up", "up"] },
    { name: "Gas Mines", arrows: ["down", "left", "left", "right"] },
    { name: "Machine Gun Sentry", arrows: ["down", "up", "right", "right", "up"] },
    { name: "Gatling Sentry", arrows: ["down", "up", "right", "left"] },
    { name: "Mortar Sentry", arrows: ["down", "up", "right", "right", "down"] },
    { name: "Autocannon Sentry", arrows: ["down", "up", "right", "up", "left", "up"] },
    { name: "Rocket Sentry", arrows: ["down", "up", "right", "right", "left"] },
    { name: "EMS Mortar Sentry", arrows: ["down", "up", "right", "down", "right"] },
    { name: "Grenadier Battlement", arrows: ["down", "right", "down", "left", "right"] },

    // mission strategems
    { name: "Reinforce", arrows: ["up", "down", "left", "right", "up"] },
    { name: "Resupply", arrows: ["down", "down", "up", "right"] },
    { name: "Hellbomb", arrows: ["down", "up", "left", "down", "up", "right", "down", "up"] },
];

const arrows = {
    down: {
        normal: "arrow_down.png",
        entered: "arrow_down_enterd.png",
        error: "arrow_down_error.png"

    },
    up: {
        normal: "arrow_up.png",
        entered: "arrow_up_enterd.png",
        error: "arrow_up_error.png"
    },
    left: {
        normal: "arrow_left.png",
        entered: "arrow_left_enterd.png",
        error: "arrow_left_error.png"
    },
    right: {
        normal: "arrow_right.png",
        entered: "arrow_right_enterd.png",
        error: "arrow_right_error.png"
    },
};

function getDirection(code) {
    switch (code) {
        case "ArrowUp":
        case "KeyW":
            return "up";

        case "ArrowDown":
        case "KeyS":
            return "down";

        case "ArrowLeft":
        case "KeyA":
            return "left";

        case "ArrowRight":
        case "KeyD":
            return "right";
    }
};

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));


let makeImg = document.createElement("img");
let chosen = null;
let arrowNummber = 0;
let canPress = true;
chooseNextStrategem();

document.addEventListener("keyup", function (event) {

    if (canPress == true) {

        // get up, down, left, right or based on wasd or arrow keys
        const approvedKeyBindings = getDirection(event.code);
        if (!approvedKeyBindings) return;

        // gets the current arrow needed for the current strategem
        const currentArrows = chosen.arrows[arrowNummber];

        // the container that has the arrow imgs inside of it.
        const arrowCombination = document.getElementById("arrowContainer");

        // this happens whenever the right arrow is pressed
        if (approvedKeyBindings === currentArrows) {
            console.log("pleas work i'm am beging you");
            arrowCombination.children[arrowNummber].src = "images/" + arrows[currentArrows].entered;

            const arrowSound = new Audio("sounds/helldivers-2-arrow.mp3");
            arrowSound.preservesPitch = false;
            arrowSound.playbackRate = Math.random() * (1.40 - 0.65) + 0.65;
            arrowSound.play();

            arrowNummber += 1;

            // if you get the sequence correct, it will set the next strategem.
            if (arrowNummber === chosen.arrows.length) {
                chooseNextStrategem();
                canPress = false;
                setTimeout(() => {
                    canPress = true;
                }, 300)
            }
        }

        //if you get an arrorw wrong your progres on this sequence gets resset
        if (approvedKeyBindings != currentArrows) {
            console.log("wrong");
            canPress = false
            const errorSound = new Audio("sounds/error_sound.wav");
            errorSound.preservesPitch = false;
            errorSound.playbackRate = Math.random() * (1.10 - 0.95) + 0.95;
            errorSound.play();
            setTimeout(() => {
                canPress = true;
            }, 300)

            arrowFlash();
            setTimeout(() => {
                arrowFlash();
            }, 170)

            arrowNummber = 0;
        }

        async function arrowFlash() {
            for (const [index, direction] of chosen.arrows.entries()) {
                // console.log(arrow);
                arrowCombination.children[index].src = "images/" + arrows[direction].error;
            }
            await sleep(120);
            for (const [index, direction] of chosen.arrows.entries()) {
                // console.log(arrow);
                arrowCombination.children[index].src = "images/" + arrows[direction].normal
                // arrowCombination.children[index].src = "images/" + arrows[direction].error;
            }
        }
    }
});


function chooseNextStrategem() {
    let randomNumber = Math.floor(Math.random() * stratagems.length);
    console.log(randomNumber);
    chosen = stratagems[randomNumber];
    arrowNummber = 0;
    document.getElementById("strategemIcon").src = "helldivers 2/" + chosen.name.replaceAll(" ", "_") + ".svg"

    document.getElementById("strategemName").innerHTML = chosen.name

    let arrowCombination = document.getElementById("arrowContainer")
    arrowCombination.innerHTML = "";

    chosen.arrows.forEach(function (direction) {
        let makeImg = document.createElement("img");
        makeImg.src = "images/" + arrows[direction].normal;
        arrowCombination.appendChild(makeImg);
    })
}

