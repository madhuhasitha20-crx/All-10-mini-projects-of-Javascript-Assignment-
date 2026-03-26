function analyzeNumber() {
    let num = document.getElementById("numberInput").value;

    if (num === "") {
        alert("Please enter a number");
        return;
    }

    let str = Math.abs(num).toString();

    // Count digits
    let digitCount = str.length;

    // Sum of digits
    let sum = 0;
    for (let i = 0; i < str.length; i++) {
        sum += parseInt(str[i]);
    }

    // Reverse using loop
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }

    // Palindrome check
    let isPalindrome = (str === reversed) ? "Yes" : "No";

    document.getElementById("result").innerHTML = `
        <p><strong>Digits:</strong> ${digitCount}</p>
        <p><strong>Sum:</strong> ${sum}</p>
        <p><strong>Palindrome:</strong> ${isPalindrome}</p>
    `;
}