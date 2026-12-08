
// Get screen element
const screen = document.getElementById("screen");

// Append value to screen
function appendToScreen(value) {
    screen.value += value;
}

// Clear screen
function clearScreen() {
    screen.value = "";
}

// Delete last character
function backspace() {
    screen.value = screen.value.slice(0, -1);
}

// Calculate result
function calculate() {
    try {
        // Evaluate safely
        screen.value = eval(screen.value);
    } catch (error) {
        screen.value = "Error";
    }
}

// Handle parentheses toggle
let parenToggle = true; // true = "(", false = ")"
function handleParens() {
    if (parenToggle) {
        appendToScreen("(");
    } else {
        appendToScreen(")");
    }
    parenToggle = !parenToggle;
}

// Add event listeners
document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", () => {
        const btnValue = button.innerText;

        switch (btnValue) {
            case "AC":
                clearScreen();
                break;
            case "Back":
                backspace();
                break;
            case "=":
                calculate();
                break;
            case "()":
                handleParens();
                break;
            default:
                appendToScreen(btnValue);
        }
    });
});
