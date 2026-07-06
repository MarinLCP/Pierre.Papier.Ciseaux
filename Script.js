// déclaration des fonctions de hasards pour que l'ordinateur puisse jouer
 function getComputerChoice() {
   let randomNumb = Math.floor(Math.random()*3)
   return randomNumb
 }

 function ExpressComputerChoice(z) {
   let convertResult = "x"
    if  (z === 0){
    convertResult = "Pierre"
    } else if (z === 1){
        convertResult = "Papier"
    } else if (z === 2) {
        convertResult = "Ciseaux"
    } return convertResult
 }

// Déclaration du calcul du gagnant
function PlayRound(getHumanChoice){
    const computerChoice = getComputerChoice()
    const  result = ExpressComputerChoice(computerChoice)
    let c = result.toLowerCase()
    let h = getHumanChoice.toLowerCase()
    let winner = false
    if (c === "pierre" && h === "ciseaux"){winner = false
    } else if(c === "pierre" && h === "papier"){winner = true
    } else if (c === 'papier' && h === "ciseaux"){winner = true
    } else if (c === "papier" && h === "pierre"){winner = false
    } else if (c === "ciseaux" && h === "pierre"){winner = true
    } else if (c === "ciseaux" && h === "papier"){winner = false}
    else if (c === h){winner = null}
    return winner
}

// déclaration du calcul du score
let computerScore = 0
let humanScore = 0
function augScore(finalWinner){
    if (finalWinner === false) {
    computerScore++
    } else if (finalWinner === true){
    humanScore++
    }
}

// actions qui se passe quand l'utiliateurs joue
Pierre.addEventListener("click", () => {
    const finalWinner = PlayRound("pierre")
    augScore(finalWinner)
    console.log(computerScore)
    console.log(humanScore)
    }
);

Papier.addEventListener("click", () => {
    const finalWinner = PlayRound("papier")
    augScore(finalWinner)
    console.log(computerScore)
    console.log(humanScore)
    }
);

Ciseaux.addEventListener("click", () => {
    const finalWinner = PlayRound("Ciseaux")
    augScore(finalWinner)
    console.log(computerScore)
    console.log(humanScore)
    }
);