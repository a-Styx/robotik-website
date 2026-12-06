
// Unified robot model controller

(function() {
  let animationState = "idle";
  let savedTime = 0;
  let wasPlaying = false;
  let animationTimeout;

  const viewer = document.getElementById("model");
  const pinsCheckbox = document.getElementById("pinsCheckbox");
  const animationCheckbox = document.getElementById("animationCheckbox");

  // Model configuration
  const defaultModel = viewer.dataset.defaultModel || "Robo.glb";
  const pinsModel = viewer.dataset.pinsModel || "RoboPins.glb";

  viewer.loop = false;

  viewer.addEventListener("load", () => {
    console.log("Available animations:", viewer.availableAnimations);

    if (savedTime > 0) {
      viewer.currentTime = savedTime;

      if (wasPlaying) {
        viewer.play();
      }

      savedTime = 0;
      wasPlaying = false;
    }
  });

  // Animation checkbox
  animationCheckbox.addEventListener("change", () => {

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

        animationTimeout = setTimeout(() => {
          viewer.pause();
          animationState = "paused-at-end";
          animationCheckbox.checked = false;
        }, 2958);

      } else if (animationState === "paused-at-end") {
        // Play Part 2
        animationState = "playing-part2";
        viewer.currentTime = 3000;
        viewer.play();

        animationTimeout = setTimeout(() => {
          viewer.pause();
          animationState = "idle";
          animationCheckbox.checked = false;
        }, 2958);
      }

    } else {
      // Checkbox switched off
      if (animationTimeout) {
        clearTimeout(animationTimeout);
      }

      viewer.pause();

      if (animationState === "playing-part1") {
        animationState = "idle";
      } else if (animationState === "playing-part2") {
        animationState = "paused-at-end";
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

    if (animationTimeout) {
      clearTimeout(animationTimeout);
    }

    viewer.src = pinsCheckbox.checked ? pinsModel : defaultModel;
  });

  viewer.addEventListener("animation-finished", () => {
    viewer.pause();

    if (animationTimeout) {
      clearTimeout(animationTimeout);
    }
  });

})();
