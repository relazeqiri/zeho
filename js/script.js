const buttons = document.querySelectorAll(".show-password");

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const input = button.previousElementSibling;

        if (input.type === "password") {
            input.type = "text";
            button.textContent = "hide";
        } else {
            input.type = "password";
            button.textContent = "show";
        }
    });
});