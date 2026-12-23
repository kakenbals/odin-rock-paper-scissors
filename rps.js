//choices
const r = "rock"
const p = "paper"
const s = "scissors"

//function that randomly generate a number and returns a string var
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
//function that takes the user answer n keeps it lowercase
function gethumanchoice() {
    const choice = prompt("rock, paper, or scissors")
    const clean = choice.trim().toLowerCase();
    if (clean === "rock") {
        return r;
    } else if (clean === "paper") {
        return p;
    } else if (clean === "scissors") {
        return s;
    }
}

//starting score
let hscore = 0
let cscore = 0

//Rock paper scissors logic and win lose message
function playround (humanchoice, computerchoice) {
    if (humanchoice === computerchoice){
        console.log("draw")
    } else if (humanchoice === r && computerchoice === s) {
        hscore++;
        console.log("You win!")
    } else if (humanchoice === s && computerchoice === p) {
        hscore++;
        console.log("You win!")
    }else if (humanchoice === p && computerchoice === r) {
        hscore++;
        console.log("You win!")
    }else {
        cscore++
        console.log("You Lose!")
    }
}
const humanSelection = gethumanchoice();
const computerSelection = getcomputerchoice();

playround(humanSelection, computerSelection);
console.log("Human:", humanSelection, "Computer:", computerSelection);
//plays a single round 

// //increment the round winner's score and logs a winner announcement
// console.log(getcomputerchoice());
// console.log(gethumanchoice());