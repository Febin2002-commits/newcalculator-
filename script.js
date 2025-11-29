const resultInput = document.getElementById('result');

function appendNumber(number) {
    const lastNumber = resultInput.value.split(/[\+\-\*\/%]/).pop();

    // Do not allow multiple decimals in one number
    if (number === '.' && lastNumber.includes('.')) return;

    resultInput.value += number;
}

function appendOperator(operator) {
    if (resultInput.value === '') return;

    const lastChar = resultInput.value.slice(-1);

    if (isOperator(lastChar)) return; // Prevent double operators

    resultInput.value += operator;
}

function clearResult() {
    resultInput.value = '';
}

function deleteLast() {
    resultInput.value = resultInput.value.slice(0, -1);
}

function calculateResult() {
    if (resultInput.value === '') return;

    try {
        const expression = resultInput.value;

        // Allow only safe characters
        if (!/^[0-9+\-*/%.]+$/.test(expression)) {
            resultInput.value = "Error";
            return;
        }

        const answer = Function("return " + expression)();
        
        // Prevent showing undefined
        resultInput.value = (answer !== undefined ? answer : "Error");

    } catch {
        resultInput.value = "Error";
    }
}

function isOperator(char) {
    return ['+', '-', '*', '/', '%'].includes(char);
}
