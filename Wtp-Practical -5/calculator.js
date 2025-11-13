const display = document.getElementById("display");
const buttons = document.querySelectorAll("td");

let currentInput = "0";

function updateDisplay() {
    display.textContent = currentInput;
}

buttons.forEach(btn => {
    btn.addEventListener("click", () => handleInput(btn.textContent));
});

function handleInput(value) {
    if (value === "C") {
        currentInput = "0";
    } 
    else if (value === "=") {
        try {
            currentInput = eval(currentInput.replace(/%/g, "/100")).toString();
        } catch {
            currentInput = "Error";
        }
    }
    else if (value === "()") {
        if (currentInput.includes("(") && !currentInput.includes(")")) {
            currentInput += ")";
        } else {
            currentInput += "(";
        }
    }
    else if (value === "+/-") {
        if (currentInput.startsWith("-")) {
            currentInput = currentInput.slice(1);
        } else {
            currentInput = "-" + currentInput;
        }
    }
    else {
        if (currentInput === "0" || currentInput === "Error") {
            currentInput = value;
        } else {
            currentInput += value;
        }
    }

    updateDisplay();
}

document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (!isNaN(key) || ["+", "-", "*", "/", "%", ".", "(", ")"].includes(key)) {
        handleInput(key);
    } 
    else if (key === "Enter" || key === "=") {
        handleInput("=");
    }
    else if (key === "Backspace") {
        currentInput = currentInput.length > 1 ? currentInput.slice(0, -1) : "0";
        updateDisplay();
    }
    else if (key.toLowerCase() === "c") {
        handleInput("C");
    }
});

updateDisplay();
