//choices
const r = "rock"
const p = "paper"
const s = "scissors"

//starting score
let hscore = 0
let cscore = 0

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
//function that takes the user answer
function gethumanchoice() {
    const choice = prompt("pick rock, paper, or scissors")
    if (choice === "rock") {
        return r;
    } else if (choice === "paper") {
        return p;
    } else if (choice === "scissors") {
        return s;
    }
}

//function that takes the human and computer choices as arguments?
function playround (manchoice, comchoice) {

}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);
//plays a single round 

//increment the round winner's score and logs a winner announcement
console.log(getcomputerchoice());
console.log(gethumanchoice());