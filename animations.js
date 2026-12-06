let animationState = "idle";
let savedTime = 0;
let wasPlaying = false;
let animationTimeout;

function playAnimationPart1() {
    if (!viewer.animationName) return;
    
    // Only play part 1 if animation is idle (not playing or paused in middle)
    if (animationState === "playing-part1" || animationState === "paused-at-end" || animationState === "playing-part2") return;
    
    if (animationTimeout) clearTimeout(animationTimeout);
    
    var checkBox = document.getElementById("myCheck");
    if (checkBox.checked == true) {
        animationState = "playing-part1";
        viewer.currentTime = 0;
        viewer.play();
        
        animationTimeout = setTimeout(() => {
            viewer.pause();
            animationState = "paused-at-end";
        }, 2958);
    }
}

function playAnimationPart2() {
    if (!viewer.animationName) return;
    
    // Only allow part 2 if we just finished part 1
    if (animationState !== "paused-at-end") return;
    
    if (animationTimeout) clearTimeout(animationTimeout);
    
    var checkBox = document.getElementById("myCheck");
    if (checkBox.checked == true) {
        animationState = "playing-part2";
        viewer.currentTime = 3000;
        viewer.play();
        
        animationTimeout = setTimeout(() => {
            viewer.pause();
            animationState = "paused-at-end";
        }, 2958);
    }
}
