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

//function that takes the human and computer choices as arguments
function playround (manchoice, comchoice) {

}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
//plays a single round 

//increment the round winner's score and logs a winner announcement
console.log(getcomputerchoice());
console.log(gethumanchoice());