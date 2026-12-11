
let submitBtn = document.getElementById("submitBtn");
let result = document.getElementById("result");

submitBtn.addEventListener("click", function() {

    let score = 0;

    let answer1 = document.querySelector('input[name="q1"]:checked');
    let answer2 = document.querySelector('input[name="q2"]:checked');
    let answer3 = document.querySelector('input[name="q3"]:checked');

    if (answer1 === null || answer2 === null || answer3 === null) {
        result.innerText = "Please answer all questions!";
        return;
    }

    if (answer1.value === "CSS") {
        score++;
    }

    if (answer2.value === "HTML") {
        score++;
    }

    if (answer3.value === "JavaScript") {
        score++;
    }

    result.innerText = "Your Score: " + score + " / 3";
});
