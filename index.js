const result = document.querySelector(".result");

document.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
        const num1 = parseFloat(number1.value);
        const num2 = parseFloat(number2.value);
        const op = btn.dataset.op;

        if (op === "+") {
            result.innerHTML = num1 + num2;
        } else if (op === "-") {
            result.innerHTML = num1 - num2;
        } else if (op === "*") {
            result.innerHTML = num1 * num2;
        } else if (op === "/") {
            result.innerHTML = num1 / num2;
        }

        if (isNaN(num1) || isNaN(num2)) {
            return (result.innerHTML = "vui lòng nhập số");
        }

        if (num2 === 0 && op === "/") {
            return (result.innerHTML = "không thể chia cho 0");
        }
    });
});
