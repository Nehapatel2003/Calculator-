let display = document.getElementById("display");

// Add number/operator to screen
function appendValue(value) {
  display.value += value;
}

// Clear the screen
function clearDisplay() {
  display.value = "";
}

// Delete last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calculate result
function calculateResult() {
  try {
    // Prevent division by zero
    if (display.value.includes("/0")) {
      display.value = "Error";
    } else {
      display.value = eval(display.value); // evaluates expression
    }
  } catch {
    display.value = "Error"; // invalid input handling
  }
}
