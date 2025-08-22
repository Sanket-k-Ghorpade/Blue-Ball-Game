document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const slider = document.getElementById("guessSlider");
  const numbersContainer = document.getElementById("numbersContainer");
  const attemptCountSpan = document.getElementById("attemptCount");
  const messageP = document.getElementById("message");
  const resetButton = document.getElementById("resetButton");

  // Game variables
  const maxAttempts = 6;
  let secretNumber;
  let attempts;
  let gameOver;
  let guessedNumbers = new Set(); // To track which numbers have been guessed

  // Create the number circles
  for (let i = 1; i <= 10; i++) {
    const circle = document.createElement("div");
    circle.classList.add("number-circle");
    circle.id = `num-${i}`;
    circle.textContent = i;
    numbersContainer.appendChild(circle);
  }

  // Function to start/reset the game
  function initializeGame() {
    secretNumber = Math.floor(Math.random() * 10) + 1;
    attempts = 0;
    gameOver = false;
    guessedNumbers.clear();

    // Reset UI
    attemptCountSpan.textContent = "0";
    messageP.textContent = "Move the slider to make a guess!";
    slider.value = 5;
    slider.disabled = false;
    resetButton.classList.add("hidden");
    document.querySelectorAll(".number-circle").forEach((circle) => {
      circle.classList.remove("too-low", "too-high", "correct");
    });
  }

  // Function to handle a guess
  function handleGuess() {
    if (gameOver) return;

    const userGuess = parseInt(slider.value);

    // Only process if this number hasn't been guessed before
    if (guessedNumbers.has(userGuess)) {
      return;
    }

    attempts++;
    attemptCountSpan.textContent = attempts;
    guessedNumbers.add(userGuess);

    const guessedCircle = document.getElementById(`num-${userGuess}`);

    if (userGuess === secretNumber) {
      messageP.textContent = `You Win! Correct number guessed in ${attempts} attempts!`;
      guessedCircle.classList.add("correct");
      endGame();
    } else if (userGuess < secretNumber) {
      messageP.textContent = "Too small!";
      guessedCircle.classList.add("too-low");
    } else {
      messageP.textContent = "Too high!";
      guessedCircle.classList.add("too-high");
    }

    if (attempts >= maxAttempts && userGuess !== secretNumber) {
      messageP.textContent = `Game Over! The correct number was ${secretNumber}.`;
      endGame();
    }
  }

  // Event listener for the slider
  slider.addEventListener("change", handleGuess);

  // Event listener for the reset button
  resetButton.addEventListener("click", initializeGame);

  function endGame() {
    gameOver = true;
    slider.disabled = true;
    resetButton.classList.remove("hidden");
  }

  // Initialize the game on page load
  initializeGame();
});
