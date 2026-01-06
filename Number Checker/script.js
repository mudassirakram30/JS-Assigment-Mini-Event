var usernum = document.getElementById("numberInput");
var show = document.getElementById("result");

function checkPrime() {
    var num = Number(usernum.value);

    if (usernum.value === "") {
        show.innerText = "Please enter a number";
        return;
    }

    if (num <= 2) {
        show.innerText = num + " is NOT a prime number";
        return;
    }

    var isPrime = true;

    for (var i = 2; i < num; i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime) {
        show.innerText = num + " is a Prime Number";
    } else {
        show.innerText = num + " is NOT a Prime Number";
    }
}
