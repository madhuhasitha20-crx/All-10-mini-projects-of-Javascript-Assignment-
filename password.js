function checkPassword() {
  let password = document.getElementById("passwordInput").value;

  let hasUppercase = false;
  let hasNumber = false;

  // Check minimum length
  if (password.length < 8) {
    document.getElementById("message").textContent =
      "❌ Weak Password: Must be at least 8 characters.";
    return;
  }

  // Loop through each character
  for (let i = 0; i < password.length; i++) {
    let ch = password[i];

    // Check uppercase
    if (ch >= 'A' && ch <= 'Z') {
      hasUppercase = true;
    }

    // Check number
    if (ch >= '0' && ch <= '9') {
      hasNumber = true;
    }
  }

  // Final result
  if (hasUppercase && hasNumber) {
    document.getElementById("message").textContent =
      "✅ Strong Password";
  } else {
    document.getElementById("message").textContent =
      "❌ Weak Password: Must contain at least one uppercase letter and one number.";
  }
}