var counter = document.getElementsByClassName("value")[0];
var count = 0;

function updateCounter(value) {
    counter.innerText = value;
}

function increment() {
    count++;
    updateCounter(count);
}

function decrement() {
    count--;
    updateCounter(count);
}

function resetCounter() {
    count = 0;
    updateCounter(count);
}
