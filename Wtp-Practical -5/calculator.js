const display = document.getElementById("display");
const buttons = document.querySelectorAll("td");

let currentInput = "0";

function updateDisplay() {
    display.textContent = currentInput;
}

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        let value = btn.textContent;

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
    });
});

updateDisplay();