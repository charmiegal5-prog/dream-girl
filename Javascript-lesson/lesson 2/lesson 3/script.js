
const form = document.getElementById("registrationForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (name === "" || email === "" || password === "" || confirmPassword === "") {

        message.textContent = "Please fill in all fields.";
        message.style.color = "red";

    } else if (password.length < 8) {

        message.textContent = "Password must be at least 8 characters.";
        message.style.color = "red";

    } else if (password !== confirmPassword) {

        message.textContent = "Passwords do not match.";
        message.style.color = "red";

    } else {

        message.textContent = "Registration successful!";
        message.style.color = "green";

        form.reset();
    }

});
