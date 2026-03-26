function reverseNumber() {
  let num = Number(document.getElementById("numberInput").value);
  let originalNum = num;
  let reversed = 0;

  if (isNaN(num) || num < 0) {
    document.getElementById("message").textContent =
      "Please enter a valid positive number.";
    return;
  }

  while (num > 0) {
    let digit = num % 10;          // Get last digit
    reversed = reversed * 10 + digit; // Build reversed number
    num = Math.floor(num / 10);    // Remove last digit
  }

  document.getElementById("message").innerHTML =
    `Original Number: <strong>${originalNum}</strong><br>` +
    `Reversed Number: <strong>${reversed}</strong>`;
}