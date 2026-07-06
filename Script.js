 const computerChoice = getComputerChoice()
 const  result = ExpressComputerChoice(computerChoice)

 function getComputerChoice() {
   let randomNumb = Math.floor(Math.random()*3)
   return randomNumb
 }

 function ExpressComputerChoice(z) {
   let convertResult = "x"
    if  (z === 0){
    convertResult = "Pierre"
    }
    else if (z === 1){
        convertResult = "Papier"
    }
    else if (z === 2) {
        convertResult = "Ciseaux"
    }
   return convertResult
 }

const Pierre = document.querySelector("#Pierre")
const Papier = document.querySelector("#papier")
const Ciseaux = document.querySelector("#Ciseaux")

Pierre.addEventListener("Click", () => {PlayRound("Pierre")});
Papier.addEventListener("Click", () => {PlayRound("Papier")});
Ciseaux.addEventListener("Click", () => {PlayRound("Ciseaux")});

function PlayRound(result, getHumanChoice){
    let c = result.toLowerCase()
    let h = getHumanChoice.toLowerCase()
    let winner = false
    if (c === "pierre" && h === "ciseaux"){winner = false
    } else if(c === "pierre" && h === "papier"){winner = true
    } else if (c === 'papier' && h === "ciseaux"){winner = true
    } else if (c === "papier" && h === "pierre"){winner = false
    } else if (c === "ciseaux" && h === "pierre"){winner = true
    } else if (c === "ciseaux" && h === "papier"){winner = false}
    else {undefined}
    return winner
}

let computerScore = 0
let humanScore = 0
const finalWinner = PlayRound(result, getHumanChoice)
function augScore(finalWinner){
    if (finalWinner === false) {
        computerScore++
    } else {
        humanScore++
    }
}

augScore(finalWinner)

 console.log(result)
 console.log(getHumanChoice)
 console.log(computerScore)
 console.log(humanScore)