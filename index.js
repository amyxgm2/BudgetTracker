const transactionDescription = document.getElementById("description");
const transactionAmount = document.getElementById("amount");
const transactionType = document.getElementById("transactionType");
const transactionList = document.getElementById("transactionList");
const budget = document.getElementById("budget");
const setBudget = document.getElementById("setBudget");
const submitTransaction = document.getElementById('submitTransaction');
const balanceDisplay =document.getElementById("balance");

let balance = 0;

// stops the page from reloading so that the inputs within the form are added to the transaction list
// not including this part will reset the page and will not allow the form to be saved into the transaction list
transactionForm.addEventListener("submit", function (e){
    e.preventDefault(); 

    updatingTransactionList();
});

function updateBalanceDisplay() {
    balanceDisplay.textContent = balance.toFixed(2);
}

setBudget.addEventListener("click", function () {
    // converting sting into number 
    const initialBudget = parseFloat(budget.value);
    // validation: ensuring the user is entering a valid amount when setting their budget
    if (isNaN(initialBudget) || initialBudget < 0) {
        alert("Please enter a valid budget amount.")
        return;
    }

    balance = initialBudget;
    updateBalanceDisplay()
});

function updatingTransactionList() {
    const description = transactionDescription.value.trim();
    const amount = parseFloat(transactionAmount.value);
    const type = transactionType.value;

    // validation: ensuring that user is entering both a valid description and amount in the input fields
    if (!description || isNaN(amount)) {
        alert("Please enter a valid description and amount.");
        return;
    }

    // adding or decreasing based on the type of income the user has selected
    if (type === "income"){
        balance += amount;
    } else {
        balance -= amount;
    }

    // adding to transaction list
    const listItem = document.createElement("li");
    listItem.textContent = `${description} - $${amount.toFixed(2)} [${type}]`;

    // will include the type of transaction: income or expense
    listItem.classList.add(type);

    transactionList.appendChild(listItem);

    updateBalanceDisplay();

    // resets the form to add another entry 
    transactionForm.reset();

}
