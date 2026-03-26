// Shopping Bill Object
let bill = {
  pen: 10,
  notebook: 50,
  bag: 500
};

// Display item prices
document.getElementById("penPrice").textContent = bill.pen;
document.getElementById("notebookPrice").textContent = bill.notebook;
document.getElementById("bagPrice").textContent = bill.bag;

// Function to calculate total bill amount
function calculateTotal() {
  return bill.pen + bill.notebook + bill.bag;
}

// Function to apply 10% discount
function applyDiscount(total) {
  return total * 0.10;
}

// Function to calculate final amount after discount
function calculateFinalAmount() {
  let total = calculateTotal();
  let discount = applyDiscount(total);
  return total - discount;
}

// Show Total
function showTotal() {
  let total = calculateTotal();
  document.getElementById("message").textContent =
    "Total Bill Amount = ₹" + total;
}

// Show Discount
function showDiscount() {
  let total = calculateTotal();
  let discount = applyDiscount(total);
  document.getElementById("message").textContent =
    "10% Discount on ₹" + total + " is ₹" + discount;
}

// Show Final Amount
function showFinal() {
  let total = calculateTotal();
  let discount = applyDiscount(total);
  let finalAmount = calculateFinalAmount();

  document.getElementById("message").innerHTML =
    "Total Bill = ₹" + total + "<br>" +
    "Discount (10%) = ₹" + discount + "<br>" +
    "Final Amount = ₹" + finalAmount;
}