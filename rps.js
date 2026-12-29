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
    }else {
        console.log("invalid")
    }
}

//function that runs the whole match
function playgame () {
    let hscore = 0
    let cscore = 0

//for loop 5 rounds new return value each round + displays score per round, break after best of 3
    for (let round = 1; round <= 5; round++) { 
        const humanSelection = gethumanchoice();
        const computerSelection = getcomputerchoice();
        playround(humanSelection, computerSelection);
        console.log("human: " + hscore + " clanker: " + cscore);
        if (hscore === 3 || cscore === 3) {
            break;
        }
    }
//scoring board logic best of 3
    if (hscore > cscore) {
            console.log("You're so goated")
        } else if (cscore > hscore) {
            console.log("You're such a bum loser, losing to a clanker")
        }else {
            console.log("Nothing matters")
        }

    //Rock paper scissors logic and results log
function playround (humanchoice, computerchoice) {
    if (humanchoice === computerchoice){
        console.log("Draw!")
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
}
playgame()