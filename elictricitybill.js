function calculateBill() {
  let units = Number(document.getElementById("unitsInput").value);
  let totalBill = 0;
  let breakdown = "";

  if (units < 0 || isNaN(units)) {
    document.getElementById("message").textContent =
      "Please enter a valid number of units.";
    return;
  }

  if (units <= 100) {
    totalBill = units * 5;
    breakdown = `${units} × ₹5 = ₹${totalBill}`;
  } 
  else if (units <= 200) {
    totalBill = (100 * 5) + ((units - 100) * 7);
    breakdown = `(100 × ₹5) + (${units - 100} × ₹7) = ₹${totalBill}`;
  } 
  else {
    totalBill = (100 * 5) + (100 * 7) + ((units - 200) * 10);
    breakdown = `(100 × ₹5) + (100 × ₹7) + (${units - 200} × ₹10) = ₹${totalBill}`;
  }

  document.getElementById("message").innerHTML =
    `Units Consumed: <strong>${units}</strong><br>` +
    `Calculation: <strong>${breakdown}</strong><br>` +
    `Total Bill = <strong>₹${totalBill}</strong>`;
}