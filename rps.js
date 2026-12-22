const r = "rock"
const p = "paper"
const s = "scissors"
//function that randomly generate a number n translate it to the string variables
function getcomputerchoice() {
    const choice = Math.floor(Math.random() * 3);
    if (choice === 0) {
        return r;
    } else if (choice === 1) {
        return p;
    } else if (choice === 2) {
        return s;
    }
}
//function that takes the user answer
function gethumanchoice() {
    const choice = prompt("potaa")
    if (choice === "rock") {
        return r;
    } else if (choice === "paper") {
        return p;
    } else if (choice === "scissors") {
        return s;
    }
}

console.log(getcomputerchoice());
console.log(gethumanchoice());