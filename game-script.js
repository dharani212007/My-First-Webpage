
let secretNumber = Math.floor(Math.random() * 20) + 1;
let attemptsLeft = 5;
function checkGuess() {
    let guess = Number(document.getElementById("guessInput").value);
    let message = document.getElementById("message");
    if (guess < 1 || guess > 20 || document.getElementById("guessInput").value === "") {
        message.textContent = "Please enter a number between 1 and 20!";
        message.style.color = "red";
        return;
    }
    if (attemptsLeft <= 0) {
        return;
    }
    attemptsLeft--;
    if (guess === secretNumber) {
        message.textContent = "Correct! You Won!";
        message.style.color = "green";
        document.getElementById("playAgain").hidden = false;
        document.getElementById("guessInput").disabled = true;
    } else if (guess > secretNumber) {
        message.textContent = "Too High!";
        message.style.color = "red";
    } else {
        message.textContent = "Too Low!";
        message.style.color = "orange";
    }
    document.getElementById("attempts").textContent =
        "Attempts remaining: " + attemptsLeft;
    if (attemptsLeft === 0 && guess !== secretNumber) {
        message.textContent = "Game Over! The number was " + secretNumber;
        document.getElementById("playAgain").hidden = false;
        document.getElementById("guessInput").disabled = true;
    }
}
function restartGame() {
    secretNumber = Math.floor(Math.random() * 20) + 1;
    attemptsLeft = 5;
    document.getElementById("guessInput").value = "";
    document.getElementById("guessInput").disabled = false;
    document.getElementById("message").textContent = "Start guessing!";
    document.getElementById("message").style.color = "darkblue";
    document.getElementById("attempts").textContent =
        "Attempts remaining: 5";
    document.getElementById("playAgain").hidden = true;
}
