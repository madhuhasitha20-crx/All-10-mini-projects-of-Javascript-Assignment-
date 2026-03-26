// User Object
let user = {
  name: "John",
  age: 25
};

// Display object initially
displayObject();

// Generic function to add property
function addProperty(obj, key, value) {
  obj[key] = value;
}

// Generic function to delete property
function deleteProperty(obj, key) {
  delete obj[key];
}

// Generic function to update property
function updateProperty(obj, key, value) {
  if (obj.hasOwnProperty(key)) {
    obj[key] = value;
  }
}

// Display object in UI
function displayObject() {
  document.getElementById("objectDisplay").textContent = JSON.stringify(user, null, 2);
}

// Handle Add
function handleAdd() {
  let key = document.getElementById("keyInput").value.trim();
  let value = document.getElementById("valueInput").value.trim();

  if (key === "" || value === "") {
    document.getElementById("message").textContent = "Please enter both key and value.";
    return;
  }

  addProperty(user, key, value);
  displayObject();
  document.getElementById("message").textContent = `Property "${key}" added successfully.`;
  clearInputs();
}

// Handle Update
function handleUpdate() {
  let key = document.getElementById("keyInput").value.trim();
  let value = document.getElementById("valueInput").value.trim();

  if (key === "" || value === "") {
    document.getElementById("message").textContent = "Please enter both key and value.";
    return;
  }

  if (user.hasOwnProperty(key)) {
    updateProperty(user, key, value);
    displayObject();
    document.getElementById("message").textContent = `Property "${key}" updated successfully.`;
  } else {
    document.getElementById("message").textContent = `Property "${key}" does not exist.`;
  }

  clearInputs();
}

// Handle Delete
function handleDelete() {
  let key = document.getElementById("keyInput").value.trim();

  if (key === "") {
    document.getElementById("message").textContent = "Please enter a key to delete.";
    return;
  }

  if (user.hasOwnProperty(key)) {
    deleteProperty(user, key);
    displayObject();
    document.getElementById("message").textContent = `Property "${key}" deleted successfully.`;
  } else {
    document.getElementById("message").textContent = `Property "${key}" does not exist.`;
  }

  clearInputs();
}

// Clear input fields
function clearInputs() {
  document.getElementById("keyInput").value = "";
  document.getElementById("valueInput").value = "";
}