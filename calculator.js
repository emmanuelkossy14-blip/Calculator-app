document.addEventListener("DOMContentLoaded", () => {
    const display = document.getElementById("display");
    const buttons = document.querySelectorAll(".btn");
    const themeSwitch = document.getElementById("theme-switch");

    // 1. Theme Toggle Logic
    themeSwitch.addEventListener("change", () => {
        document.body.classList.toggle("dark");
    });

    // 2. Calculator Logic
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const value = button.getAttribute("data-value");

            if (value === "C") {
                display.textContent = "0";
            } 
            else if (value === "Del") {
                if (display.textContent.length > 1) {
                    display.textContent = display.textContent.slice(0, -1);
                } else {
                    display.textContent = "0";
                }
            } 
            else if (value === "=") {
                try {
                    // Using Function() constructor as a safer alternative to eval()
                    const result = new Function('return ' + display.textContent)();
                    display.textContent = Number.isInteger(result) ? result : result.toFixed(2);
                } catch {
                    display.textContent = "Error";
                }
            } 
            else {
                if (display.textContent === "0" && value !== ".") {
                    display.textContent = value;
                } else {
                    display.textContent += value;
                }
            }
        });
    });
});