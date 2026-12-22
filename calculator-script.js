
let display = document.getElementById("display");

let firstNumber = 0;
let operator = "";
let shouldResetDisplay = false;

// Add numbers and operators
function addValue(value) {

    if (["+", "-", "*", "/"].includes(value)) {

        if (display.value === "Cannot divide by zero") {
            return;
        }

        if (operator !== "" && !shouldResetDisplay) {
            calculate();
        }

        firstNumber = Number(display.value);
        operator = value;
        shouldResetDisplay = true;

        return;
    }

    if (shouldResetDisplay) {

        display.value = value === "." ? "0." : value;
        shouldResetDisplay = false;

    } else {

        if (value === "." && display.value.includes(".")) {
            return;
        }

        if (display.value === "0" && value !== ".") {
            display.value = value;
        } else {
            display.value += value;
        }
    }
}

// Calculate the result
function calculate() {

    if (operator === "" || shouldResetDisplay) {
        return;
    }

    let secondNumber = Number(display.value);
    let result;

    if (operator === "+") {
        result = firstNumber + secondNumber;
    }
    else if (operator === "-") {
        result = firstNumber - secondNumber;
    }
    else if (operator === "*") {
        result = firstNumber * secondNumber;
    }
    else if (operator === "/") {

        if (secondNumber === 0) {
            display.value = "Cannot divide by zero";
            operator = "";
            shouldResetDisplay = true;
            return;
        }

        result = firstNumber / secondNumber;
    }

    display.value = Number(result.toFixed(8));

    firstNumber = Number(display.value);
    operator = "";
    shouldResetDisplay = true;
}

// Clear the calculator
function clearDisplay() {

    display.value = "0";
    firstNumber = 0;
    operator = "";
    shouldResetDisplay = false;
}

// Delete the last digit
function deleteNumber() {

    if (shouldResetDisplay ||
        display.value === "Cannot divide by zero") {

        display.value = "0";
        shouldResetDisplay = false;

    } else {

        display.value = display.value.slice(0, -1);

        if (display.value === "" || display.value === "-") {
            display.value = "0";
        }
    }
}
