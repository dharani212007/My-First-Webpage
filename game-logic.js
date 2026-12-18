
let userScore = 0;
let computerScore = 0;

function playGame(userChoice) {

    let choices = ["Rock", "Paper", "Scissors"];

    let randomNumber = Math.floor(Math.random() * 3);

    let computerChoice = choices[randomNumber];

    document.getElementById("userChoice").textContent =
        "Your Choice: " + userChoice;

    document.getElementById("computerChoice").textContent =
        "Computer Choice: " + computerChoice;

    let result = "";

    if (userChoice === computerChoice) {

        result = "It's a Draw!";

    } else if (
        (userChoice === "Rock" && computerChoice === "Scissors") ||
        (userChoice === "Paper" && computerChoice === "Rock") ||
        (userChoice === "Scissors" && computerChoice === "Paper")
    ) {

        result = "You Win!";
        userScore++;

    } else {

        result = "Computer Wins!";
        computerScore++;

    }

    document.getElementById("result").textContent = result;

    document.getElementById("userScore").textContent = userScore;

    document.getElementById("computerScore").textContent = computerScore;

}

function restartGame() {

    userScore = 0;
    computerScore = 0;

    document.getElementById("userChoice").textContent =
        "Your Choice: -";

    document.getElementById("computerChoice").textContent =
        "Computer Choice: -";

    document.getElementById("result").textContent = "Let's Play!";

    document.getElementById("userScore").textContent = 0;

    document.getElementById("computerScore").textContent = 0;

}
