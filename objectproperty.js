// Car Object
let car = {
  brand: "Toyota",
  model: "Innova",
  year: 2022,
  color: "White"
};

// Display object values
document.getElementById("brand").textContent = car.brand;
document.getElementById("model").textContent = car.model;
document.getElementById("year").textContent = car.year;
document.getElementById("color").textContent = car.color;

// Function to count properties using loop
function countProperties() {
  let count = 0;

  for (let key in car) {
    count++;
  }

  document.getElementById("message").textContent =
    "Total number of properties in the object = " + count;
}