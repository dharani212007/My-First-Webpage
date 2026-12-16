
let passwordInput = document.getElementById("password");

let confirmInput = document.getElementById("confirmPassword");

passwordInput.addEventListener("input", checkStrength);

confirmInput.addEventListener("input", checkMatch);

function checkStrength() {

    let password = passwordInput.value;

    let score = 0;

    let hasLength = password.length >= 8;
    let hasUppercase = /[A-Z]/.test(password);
    let hasLowercase = /[a-z]/.test(password);
    let hasNumber = /[0-9]/.test(password);
    let hasSpecial = /[^A-Za-z0-9]/.test(password);

    if (password === "") {
        document.getElementById("strengthMessage").textContent =
            "Please enter a password";

        document.getElementById("strengthIndicator").style.width = "0%";

        document.getElementById("strengthIndicator").style.backgroundColor =
            "gray";

    } else {

        if (hasLength) score++;
        if (hasUppercase) score++;
        if (hasLowercase) score++;
        if (hasNumber) score++;
        if (hasSpecial) score++;

        let message = document.getElementById("strengthMessage");

        let indicator = document.getElementById("strengthIndicator");

        if (score <= 2) {
            message.textContent = "Weak Password";
            message.style.color = "red";
            indicator.style.width = "33%";
            indicator.style.backgroundColor = "red";

        } else if (score <= 4) {
            message.textContent = "Medium Password";
            message.style.color = "orange";
            indicator.style.width = "66%";
            indicator.style.backgroundColor = "orange";

        } else {
            message.textContent = "Strong Password";
            message.style.color = "green";
            indicator.style.width = "100%";
            indicator.style.backgroundColor = "green";
        }
    }

    updateRequirement("length", hasLength);
    updateRequirement("uppercase", hasUppercase);
    updateRequirement("lowercase", hasLowercase);
    updateRequirement("number", hasNumber);
    updateRequirement("special", hasSpecial);

    checkMatch();
}

function updateRequirement(id, condition) {

    let item = document.getElementById(id);

    if (condition) {
        item.textContent = "✓ " + getRequirementName(id);
        item.style.color = "green";
    } else {
        item.textContent = "✗ " + getRequirementName(id);
        item.style.color = "red";
    }
}

function getRequirementName(id) {

    if (id === "length") return "At least 8 characters";
    if (id === "uppercase") return "At least one uppercase letter";
    if (id === "lowercase") return "At least one lowercase letter";
    if (id === "number") return "At least one number";
    if (id === "special") return "At least one special character";

}

function showPassword() {

    let password = document.getElementById("password");

    if (password.type === "password") {
        password.type = "text";
        document.querySelector("button").textContent = "Hide Password";
    } else {
        password.type = "password";
        document.querySelector("button").textContent = "Show Password";
    }
}

function checkMatch() {

    let password = passwordInput.value;

    let confirmPassword = confirmInput.value;

    let message = document.getElementById("matchMessage");

    if (confirmPassword === "") {
        message.textContent = "";
    } else if (password === confirmPassword) {
        message.textContent = "Passwords Match";
        message.style.color = "green";
    } else {
        message.textContent = "Passwords Do Not Match";
        message.style.color = "red";
    }
}

function resetPassword() {

    passwordInput.value = "";
    confirmInput.value = "";

    document.getElementById("strengthMessage").textContent =
        "Password strength will appear here";

    document.getElementById("strengthMessage").style.color = "darkblue";

    document.getElementById("strengthIndicator").style.width = "0%";

    document.getElementById("strengthIndicator").style.backgroundColor =
        "gray";

    document.getElementById("matchMessage").textContent = "";

    updateRequirement("length", false);
    updateRequirement("uppercase", false);
    updateRequirement("lowercase", false);
    updateRequirement("number", false);
    updateRequirement("special", false);
}
