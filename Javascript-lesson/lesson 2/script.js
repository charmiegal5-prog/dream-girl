
let count = 0;

const display = document.getElementById("count");

const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");
const reset = document.getElementById("reset");

// Function to update the counter
function updateCounter() {

    display.textContent = count;

    if (count >= 10) {
        display.style.color = "green";
    } else {
        display.style.color = "goldenrod";
    }

}

// Increase button
increase.addEventListener("click", function() {
    count++;
    updateCounter();
});

// Decrease button
decrease.addEventListener("click", function() {

    if (count > 0) {
        count--;
    }

    updateCounter();

});

// Reset button
reset.addEventListener("click", function() {
    count = 0;
    updateCounter();
});
