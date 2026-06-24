const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let expression = "";

// Update display
function updateDisplay() {
    display.value = expression || "0";
}

// Convert symbols to JavaScript operators
function formatExpression(exp) {
    return exp
        .replace(/×/g, "*")
        .replace(/÷/g, "/");
}

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.innerText;

        switch (value) {

            case "AC":
                expression = "";
                break;

            case "⌫":
                expression = expression.slice(0, -1);
                break;

            case "=":

                try {

                    let result = eval(formatExpression(expression));

                    if (result === Infinity || isNaN(result)) {
                        expression = "";
                        display.value = "Error";
                        return;
                    }

                    expression = result.toString();

                } catch {

                    expression = "";
                    display.value = "Error";
                    return;

                }

                break;

            default:
                expression += value;

        }

        updateDisplay();

    });

});

// Keyboard Support

document.addEventListener("keydown", (e) => {

    const key = e.key;

    if ("0123456789+-*/.%".includes(key)) {

        expression += key;

    }

    else if (key === "Enter") {

        e.preventDefault();

        try {

            expression = eval(expression).toString();

        } catch {

            expression = "";
            display.value = "Error";
            return;

        }

    }

    else if (key === "Backspace") {

        expression = expression.slice(0, -1);

    }

    else if (key === "Escape") {

        expression = "";

    }

    updateDisplay();

});