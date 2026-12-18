let count = 0;

// Get HTML elements
let countDisplay = document.getElementById("count");

let incrementBtn = document.getElementById("increment");
let decrementBtn = document.getElementById("decrement");
let resetBtn = document.getElementById("reset");

// Increment button
incrementBtn.addEventListener("click", function() {
    count++;
    countDisplay.innerText = count;
});

// Decrement button
decrementBtn.addEventListener("click", function() {
    count--;
    countDisplay.innerText = count;
});

// Reset button
resetBtn.addEventListener("click", function() {
    count = 0;
    countDisplay.innerText = count;
});