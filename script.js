const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const operators = ["+", "-", "*", "/"];

let expression = "";

/* ===== Events ===== */
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const value = btn.dataset.value;

        // Clear
        if (value === "C") {
            expression = "";
            display.value = "";
            return;
        }

        // Calculate
        if (value === "=") {
            try {
                const result = calculateExpression(expression);
                display.value = result;
                expression = result.toString();

                display.classList.add("result");
                setTimeout(() => display.classList.remove("result"), 200);
            } catch {
                display.value = "Error";
                expression = "";

                display.classList.add("error");
                setTimeout(() => display.classList.remove("error"), 300);
            }
            return;
        }

        // Prevent two operators in a row
        const lastChar = expression.slice(-1);
        if (operators.includes(value) && operators.includes(lastChar)) return;

        // Prevent starting with an operator
        if (expression === "" && operators.includes(value)) return;

        expression += value;
        display.value = expression;
    });
});

/* ===== Theme Toggle ===== */
const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
    }
});

/* ===== Calculator Logic ===== */
function calculateExpression(expr) {
    let tokens = tokenize(expr);
    tokens = processHighPriority(tokens);
    return processLowPriority(tokens);
}

function tokenize(expr) {
    return expr.match(/(\d+\.?\d*|\+|\-|\*|\/)/g);
}

function processHighPriority(tokens) {
    let result = [];

    for (let i = 0; i < tokens.length; i++) {
        if (tokens[i] === "*" || tokens[i] === "/") {
            const a = Number(result.pop());
            const b = Number(tokens[++i]);
            result.push(tokens[i - 1] === "*" ? a * b : a / b);
        } else {
            result.push(tokens[i]);
        }
    }
    return result;
}

function processLowPriority(tokens) {
    let total = Number(tokens[0]);

    for (let i = 1; i < tokens.length; i += 2) {
        const op = tokens[i];
        const num = Number(tokens[i + 1]);
        if (op === "+") total += num;
        else total -= num;
    }
    return total;
}
