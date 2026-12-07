
const heading = document.getElementById("heading");
const message = document.getElementById("message");
const button = document.getElementById("changeBtn");

button.addEventListener("click", function() {

    heading.textContent = "Congratulations!";

    message.textContent = "You have successfully learned DOM manipulation!";

    document.body.style.background = "#e5d5ff";

});
