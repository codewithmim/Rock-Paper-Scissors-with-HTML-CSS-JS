const playerScoreElement = document.getElementById("player-score");
const computerScoreElement = document.getElementById("computer-score");
const computerChoiceElement = document.getElementById("computer-choice");
const resultElement = document.getElementById("result");
const resetButton = document.getElementById("reset");
const notificationElement = document.getElementById("notification");
const roundIndicatorElement = document.getElementById("round-indicator");
const choices = document.querySelectorAll(".choice");

let playerScore = 0;
let computerScore = 0;
let roundNumber = 0;
const choiceArray = ["rock", "paper", "scissors"];

// Add click event listeners to each choice
choices.forEach((choiceEl) => {
  choiceEl.addEventListener("click", () => {
    // prefer dataset but fallback to attribute
    const raw =
      (choiceEl.dataset && choiceEl.dataset.choice) ??
      choiceEl.getAttribute("data-choice");

    if (!raw) {
      console.warn("choice element missing data-choice:", choiceEl);
      return;
    }

    const playerChoice = raw.toLowerCase().trim();
    const computerChoice =
      choiceArray[Math.floor(Math.random() * choiceArray.length)];

    // debug: see actual values
    console.log(
      "playerChoice:",
      playerChoice,
      "computerChoice:",
      computerChoice
    );

    computerChoiceElement.textContent = `Computer chose: ${computerChoice}`;
    playRound(playerChoice, computerChoice);
  });
});

// Reset Button
resetButton.addEventListener("click", resetScores);

// The core PlayRound function
function playRound(playerChoice, computerChoice) {
  let resultMessage;

  if (playerChoice === computerChoice) {
    resultMessage = `It's a draw! ${playerChoice}`;
  } else {
    const winningCombinations = {
      rock: "scissors",
      paper: "rock",
      scissors: "paper",
    };

    if (winningCombinations[playerChoice] === computerChoice) {
      playerScore++;
      playerScoreElement.textContent = `Player: ${playerScore}`;
      resultMessage = `You win! ${playerChoice} beats ${computerChoice}`;
    } else {
      computerScore++;
      computerScoreElement.textContent = `Computer: ${computerScore}`;
      resultMessage = `You lose! ${computerChoice} beats ${playerChoice}`;
    }
  }

  showNotification(resultMessage);
  setTimeout(() => {
    resultElement.textContent = resultMessage;
    showRoundIndicator();
  }, 2000);
}

// Reset Function
function resetScores() {
  playerScore = 0;
  computerScore = 0;
  roundNumber = 0;
  playerScoreElement.textContent = `Player: 0`;
  computerScoreElement.textContent = `Computer: 0`;
  resultElement.textContent = "Make Your Move!";
  computerChoiceElement.textContent = "";
}

// Notification and Indicator
function showNotification(message) {
  notificationElement.textContent = message;
  notificationElement.classList.remove("hidden");
  setTimeout(() => {
    notificationElement.classList.add("hidden");
  }, 2000);
}

function showRoundIndicator() {
  roundIndicatorElement.textContent = `Round ${++roundNumber}`;
  roundIndicatorElement.classList.add("visible");
  setTimeout(() => {
    roundIndicatorElement.classList.remove("visible");
  }, 1000);
}
