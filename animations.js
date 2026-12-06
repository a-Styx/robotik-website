let animationState = "idle";
let savedTime = 0;
let wasPlaying = false;
const viewer = document.getElementById("model");
let animationTimeout;

const defaultModel = viewer.dataset.defaultModel || "Robo.glb";
const pinsModel = viewer.dataset.pinsModel || "RoboPins.glb";

function playAnimationPart1() {
    var checkbox = document.getElementById("animationCheck");

    if (!viewer.animationName) return;

    if (checkbox.checked === true) {

        // Play Part 1 (0-2958ms)
        // Only play part 1 if animation is idle (not playing or paused in middle)
        if (animationState === "playing-part1" || animationState === "paused-at-end" || animationState === "playing-part2") return;
    
        if (animationTimeout) clearTimeout(animationTimeout);
    
        animationState = "playing-part1";
        viewer.currentTime = 0;
        viewer.play();
        
        // Pause at end of part 1
        animationTimeout = setTimeout(() => {
        viewer.pause();
        animationState = "paused-at-end";
        }, 2958);
    };

    // Play Part 2 (3000-5958ms) - only if part 1 just finished
    if (checkbox.checked === false) {

        // Only allow part 2 if we just finished part 1
        if (animationState !== "paused-at-end") return;
        
        if (animationTimeout) clearTimeout(animationTimeout);
        
        animationState = "playing-part2";
        viewer.currentTime = 3000;
        viewer.play();
        
        // Play for 2958ms (3000 to 5958)
        animationTimeout = setTimeout(() => {
        viewer.pause();
        animationState = "idle";
        }, 2958);
    };
}

function togglePins() {
    var checkBox = document.getElementById("pinsCheck");

    if (checkBox.checked === true) {
        viewer.src = pinsModel;
    }

    if (checkBox.checked === false) {
        viewer.src = defaultModel;
    }
}
