
// Unified robot model controller

(function() {
  let animationState = "idle";
  let savedTime = null;
  let wasPlaying = false;
  let animationTimeout;
  let animationDeadline = 0;
  let remainingAnimationTime = 0;

  const viewer = document.getElementById("model");
  const pinsCheckbox = document.getElementById("pinsCheckbox");
  const animationCheckbox = document.getElementById("animationCheckbox");

  // Model configuration
  const defaultModel = viewer.dataset.defaultModel || "Robo.glb";
  const pinsModel = viewer.dataset.pinsModel || "RoboPins.glb";

  function scheduleAnimationTimeout(duration) {
    pinsCheckbox.disabled = true;
    animationDeadline = Date.now() + duration;
    animationTimeout = setTimeout(() => {
      viewer.pause();
      animationState = animationState === "playing-part1" ? "paused-at-end" : "idle";
      animationCheckbox.checked = false;
      pinsCheckbox.disabled = false;
      animationTimeout = undefined;
      animationDeadline = 0;
    }, duration);
  }

  viewer.addEventListener("load", () => {
    console.log("Available animations:", viewer.availableAnimations);
    viewer.loop = false;

    if (savedTime !== null) {
      viewer.currentTime = savedTime;

      if (wasPlaying) {
        viewer.play();
        scheduleAnimationTimeout(remainingAnimationTime);
      }

      savedTime = null;
      wasPlaying = false;
      remainingAnimationTime = 0;
    }
  });

  // Animation checkbox
  animationCheckbox.addEventListener("change", () => {
    if (animationState === "playing-part1" || animationState === "playing-part2") {
      animationCheckbox.checked = true;
      return;
    }

    if (!viewer.animationName) {
      animationCheckbox.checked = false;
      return;
    }

    if (animationCheckbox.checked) {

      if (animationState === "idle") {
        // Play Part 1
        animationState = "playing-part1";
        viewer.currentTime = 0;
        viewer.play();
        scheduleAnimationTimeout(2958);

      } else if (animationState === "paused-at-end") {
        // Play Part 2
        animationState = "playing-part2";
        viewer.currentTime = 3000;
        viewer.play();
        scheduleAnimationTimeout(2958);
      }
    }
  });

  // Pins checkbox
  pinsCheckbox.addEventListener("change", () => {

    savedTime = viewer.currentTime;

    wasPlaying = (
      animationState === "playing-part1" ||
      animationState === "playing-part2"
    );
    remainingAnimationTime = wasPlaying
      ? Math.max(0, animationDeadline - Date.now())
      : 0;

    if (animationTimeout) {
      clearTimeout(animationTimeout);
    }
    animationTimeout = undefined;
    animationDeadline = 0;

    viewer.src = pinsCheckbox.checked ? pinsModel : defaultModel;
  });

  viewer.addEventListener("animation-finished", () => {
    viewer.pause();
  });

})();
