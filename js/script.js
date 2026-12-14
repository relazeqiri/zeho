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

const confirmPassword = document.getElementById("confirm-password");

if (confirmPassword) {
    const password = document.getElementById("register-password");
    const registerForm = document.querySelector("form.form");

    registerForm.addEventListener("submit", function (event) {
        if (password.value !== confirmPassword.value) {
            event.preventDefault();
            alert("passwords do not match");
        }
    });
}