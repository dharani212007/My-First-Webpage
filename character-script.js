
let textInput = document.getElementById("text-input");

let charCount = document.getElementById("char-count");
let wordCount = document.getElementById("word-count");
let remaining = document.getElementById("remaining");
let warning = document.getElementById("warning");

// Count characters and words
textInput.addEventListener("input", function() {

    let text = textInput.value;

    // Count characters
    let characters = text.length;

    // Count words
    let words = text.trim().split(/\s+/);

    if (text.trim() === "") {
        words = [];
    }

    let totalWords = words.length;

    // Calculate remaining characters
    let left = 100 - characters;

    // Display counts
    charCount.textContent = characters;
    wordCount.textContent = totalWords;
    remaining.textContent = left;

    // Change counter color
    charCount.classList.remove("near-limit", "limit-reached");

    if (characters === 100) {

        charCount.classList.add("limit-reached");
        warning.textContent = "Maximum character limit reached!";

    }
    else if (characters >= 80) {

        charCount.classList.add("near-limit");
        warning.textContent = "You are close to the character limit!";

    }
    else {

        warning.textContent = "";

    }

});

// Clear the text
function clearText() {

    textInput.value = "";

    charCount.textContent = "0";
    wordCount.textContent = "0";
    remaining.textContent = "100";

    warning.textContent = "";

    charCount.classList.remove("near-limit", "limit-reached");
}
