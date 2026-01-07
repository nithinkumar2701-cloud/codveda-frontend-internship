let count = 0;

const countDisplay = document.getElementById("count");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

incrementBtn.addEventListener("click", function () {
    count++;
    countDisplay.innerText = count;
});

decrementBtn.addEventListener("click", function () {
    if (count > 0) {
        count--;
        countDisplay.innerText = count;
    }
});

resetBtn.addEventListener("click", function () {
    count = 0;
    countDisplay.innerText = count;
});