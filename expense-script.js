
let expenses = [];

function addExpense() {
    let name = document.getElementById("expense-name").value;
    let amount = Number(document.getElementById("expense-amount").value);
    let category = document.getElementById("category").value;

    if (name.trim() === "" || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter a valid expense name and amount!");
        return;
    }

    let expense = {
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    displayExpenses();

    document.getElementById("expense-name").value = "";
    document.getElementById("expense-amount").value = "";
}

function displayExpenses() {
    let list = document.getElementById("expense-list");
    let total = 0;

    list.innerHTML = "";

    expenses.forEach(function(expense, index) {
        total = total + expense.amount;

        let item = document.createElement("div");
        item.className = "expense-item";

        item.innerHTML = `
            <div class="expense-details">
                <strong>${escapeHTML(expense.name)}</strong><br>
                ₹${expense.amount.toFixed(2)}<br>
                <small>${expense.category}</small>
            </div>
            <button class="delete-btn"
                onclick="deleteExpense(${index})">
                Delete
            </button>
        `;

        list.appendChild(item);
    });

    document.getElementById("total").textContent = total.toFixed(2);
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    displayExpenses();
}

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(character) {
        let symbols = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return symbols[character];
    });
}
