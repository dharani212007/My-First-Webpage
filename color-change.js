
let redBtn = document.getElementById("redBtn");
let greenBtn = document.getElementById("greenBtn");
let blueBtn = document.getElementById("blueBtn");
let yellowBtn = document.getElementById("yellowBtn");
let resetBtn = document.getElementById("resetBtn");
let randomBtn = document.getElementById("randomBtn");

let colorName = document.getElementById("colorName");
function changeColor(color, name) {
    document.body.style.backgroundColor = color;
    colorName.innerText = "Selected Color: " + name;
}

redBtn.addEventListener("click", function() {
    changeColor("red", "Red");
});

greenBtn.addEventListener("click", function() {
    changeColor("green", "Green");
});

blueBtn.addEventListener("click", function() {
    changeColor("blue", "Blue");
});

yellowBtn.addEventListener("click", function() {
    changeColor("yellow", "Yellow");
});

resetBtn.addEventListener("click", function() {
    changeColor("aliceblue", "Original");
});

randomBtn.addEventListener("click", function() {
    let randomColor = "#" + Math.floor(Math.random() * 16777215)
        .toString(16).padStart(6, "0");

    changeColor(randomColor, randomColor);
});
