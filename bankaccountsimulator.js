// Bank Account Object
let account = {
  name: "Ravi",
  balance: 1000
};

// Display initial values
document.getElementById("accountName").textContent = account.name;
document.getElementById("accountBalance").textContent = account.balance;

// Deposit Function
function deposit() {
  let amount = Number(document.getElementById("amount").value);

  if (amount <= 0 || isNaN(amount)) {
    document.getElementById("message").textContent = "Please enter a valid deposit amount.";
    return;
  }

  account.balance += amount;
  document.getElementById("accountBalance").textContent = account.balance;
  document.getElementById("message").textContent = "₹" + amount + " deposited successfully!";
  document.getElementById("amount").value = "";
}

// Withdraw Function
function withdrawMoney() {
  let amount = Number(document.getElementById("amount").value);

  if (amount <= 0 || isNaN(amount)) {
    document.getElementById("message").textContent = "Please enter a valid withdrawal amount.";
    return;
  }

  if (amount > account.balance) {
    document.getElementById("message").textContent = "Insufficient balance! Cannot withdraw.";
    return;
  }

  account.balance -= amount;
  document.getElementById("accountBalance").textContent = account.balance;
  document.getElementById("message").textContent = "₹" + amount + " withdrawn successfully!";
  document.getElementById("amount").value = "";
}

// Check Balance Function
function checkBalance() {
  document.getElementById("message").textContent = "Current Balance: ₹" + account.balance;
}